// 打卡要核對人真的在場：手機送來當時的位置，這裏比對完就丟掉，不存也不寫進任何記錄。
// 另外和同一個人前後的打卡比：兩處之間要走得到（高鐵的速度為上限），不然就是位置被改過，或一個帳號好幾個人在用。
import { hallSpot } from './halls.js';
export const SPOT = { area: 80, rough: 200, kmh: 300, free: 2, late: 26 * 36e5, ahead: 5 * 6e4 };
const OLD = 'T04:00:00.000Z';      // 從舊版抄過來的打卡只知道哪一天，時間是補上去的，不拿來比
export function km(a, b) { const k = Math.PI / 180, s = Math.sin((b[1] - a[1]) * k / 2) ** 2 + Math.cos(a[1] * k) * Math.cos(b[1] * k) * Math.sin((b[0] - a[0]) * k / 2) ** 2; return 12742 * Math.asin(Math.sqrt(s)); }
const day = t => new Date(t + 288e5).toISOString().slice(0, 10), real = at => typeof at === 'string' && !at.endsWith(OLD) && Number.isFinite(Date.parse(at));
// 兩次打卡之間來不來得及：回來得及要幾分鐘
export function tooFast(h1, t1, h2, t2) { const a = hallSpot(h1), b = hallSpot(h2); if (!a || !b || h1 === h2) return false; const d = km(a, b); return d > SPOT.free && Math.abs(t1 - t2) / 36e5 < (d - SPOT.free) / SPOT.kmh; }
// at：{x, y, r, t}；t 是手機取得位置的時間（斷線時先記下、連線後才補送）。過關回 { at }，不過回 { error }
export async function checkSpot(db, id, hall, at, now = Date.now()) {
  if (!at || ![at.x, at.y, at.r].every(Number.isFinite) || at.r < 0) return { error: 'no_position' };
  const t = at.t === undefined ? now : Number(at.t); if (!Number.isFinite(t) || t > now + SPOT.ahead || t < now - SPOT.late || day(t) !== day(now)) return { error: 'old_position' };
  if (at.r > SPOT.rough) return { error: 'rough_position' };
  const p = hallSpot(hall), far = p ? km([at.x, at.y], p) * 1000 : Infinity; if (far > SPOT.area + Math.min(at.r, 100) * .7 + 15) return { error: 'too_far' };
  const when = Math.min(t, now), { results } = await db.prepare("SELECT hall, at FROM lamp_log WHERE kind = 'visit' AND day >= ?1 AND user_id IN (SELECT id FROM users WHERE id = ?2 OR merged_into = ?2)").bind(day(when - 864e5), id).all();
  for (const r of results || []) if (real(r.at) && tooFast(r.hall, Date.parse(r.at), hall, when)) return { error: 'too_fast', from: r.hall };
  return { at: new Date(when).toISOString() };
}
// 回頭查：同一個人走不到的打卡。rows 要有 id（併過帳號的算同一人）、hall、at；回後面那一次，和它前一次
export function oddOnes(rows) {
  const by = new Map(), out = []; for (const r of rows) if (real(r.at)) (by.get(r.id) || by.set(r.id, []).get(r.id)).push(r);
  for (const L of by.values()) { L.sort((a, b) => a.at < b.at ? -1 : 1); let last = null; for (const r of L) { if (last && tooFast(last.hall, Date.parse(last.at), r.hall, Date.parse(r.at))) out.push({ ...r, from: last.hall, fromAt: last.at }); else last = r; } }
  return out;
}
