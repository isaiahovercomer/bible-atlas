// 看見金燈臺：守護金燈臺。這是遊戲的想像，不是聖經的記載，頁面上有寫明。
// 只攻擊已經點亮的會所。巨人走在地上，走一天才到，圍住以後慢慢削：一座燈臺從滿到空要七天（燈越多越耐久，最多十一天）。
// 空中的黑影突然來，幾小時後自己離開，削得比巨人快一點，但留不久。
// 燈臺削到零只是暗下來，打卡次數、經驗值、光圈都不會少；有人去打卡就重新亮起來。
// 沒有排程：每次有人讀，就照時間算到現在（數值存「在某個時刻是多少」）。
import { hallXp, lampsOf, today } from './lamp.js';
import { HALL_IDS } from './halls.js';
const H = 36e5, DAY = 24 * H;
export const SIEGE = {
  week: 7, tough: .1, heal: 12,              // 幾天削完；每多一盞燈多耐一成；沒被圍時一天自己回多少
  walk: 24, sky: [4, 8], rest: 3, grace: 1,  // 巨人走幾小時；黑影留幾小時；退敵後那裏安靜幾天；剛點亮的安靜幾天
  kinds: { small: { hp: 60, size: 46, days: 1 }, mid: { hp: 130, size: 64, days: 1 }, big: { hp: 260, size: 88, days: 1 }, shadow: { hp: 45, size: 26, days: .3 } },
  hit: { visit: 60, pray: 12, oil: 8 }, mend: { visit: 30, pray: 8, oil: 7 },
  oil: { visit: 3, pray: 1, win: 1, max: 30, perDay: 10 }, fight: { perDay: 3, cap: 20, here: 40, min: 20e3, max: 180e3 }, xp: 15,
};
const all = async (db, q, ...b) => (await db.prepare(q).bind(...b).all()).results || [], one = (db, q, ...b) => db.prepare(q).bind(...b).first(), run = (db, q, ...b) => db.prepare(q).bind(...b).run();
let made = null, making = null;
export function ensureSiege(db) {
  if (made === db) return making; made = db;
  return making = db.batch([
    'CREATE TABLE IF NOT EXISTS lamp_foe (id TEXT PRIMARY KEY, hall TEXT NOT NULL, kind TEXT NOT NULL, hp INTEGER NOT NULL, born INTEGER NOT NULL, arrive INTEGER NOT NULL, leave INTEGER NOT NULL DEFAULT 0, bearing INTEGER NOT NULL, ended INTEGER NOT NULL DEFAULT 0, won INTEGER NOT NULL DEFAULT 0)', 'CREATE INDEX IF NOT EXISTS idx_lamp_foe ON lamp_foe (ended, hall)',
    'CREATE TABLE IF NOT EXISTS lamp_life (hall TEXT PRIMARY KEY, life REAL NOT NULL, at INTEGER NOT NULL)',
    'CREATE TABLE IF NOT EXISTS lamp_blow (foe TEXT NOT NULL, user_id TEXT NOT NULL, hall TEXT NOT NULL, kind TEXT NOT NULL, dmg INTEGER NOT NULL, day TEXT NOT NULL, at INTEGER NOT NULL)', 'CREATE INDEX IF NOT EXISTS idx_lamp_blow ON lamp_blow (user_id, day)', 'CREATE INDEX IF NOT EXISTS idx_lamp_blow_foe ON lamp_blow (foe)',
    'CREATE TABLE IF NOT EXISTS lamp_oil (user_id TEXT PRIMARY KEY, n INTEGER NOT NULL)', 'CREATE TABLE IF NOT EXISTS lamp_duel (user_id TEXT PRIMARY KEY, foe TEXT NOT NULL, at INTEGER NOT NULL)',
  ].map(q => db.prepare(q))).catch(e => { made = null; throw e; });
}
export const FORGET_SIEGE = ['DELETE FROM lamp_blow WHERE user_id = ?', 'DELETE FROM lamp_oil WHERE user_id = ?', 'DELETE FROM lamp_duel WHERE user_id = ?'];
const rnd = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
// 一天削多少（百分比）
export const rate = (kind, lamps) => 100 / SIEGE.week / (1 + SIEGE.tough * Math.max(0, lamps - 1)) * (kind === 'shadow' ? 1.6 : 1);
// 把一座燈臺算到 t：foes 是攻擊過這裏的（含已結束的），先後照時間切段
export function lifeAt(row, foes, lamps, t) {
  let life = row ? row.life : 100, from = row ? row.at : t; if (from >= t) return life; const cuts = new Set([from, t]); for (const f of foes) for (const x of [f.arrive, f.ended || f.leave]) if (x > from && x < t) cuts.add(x);
  const L = [...cuts].sort((a, b) => a - b); for (let i = 1; i < L.length; i++) { const a = L[i - 1], days = (L[i] - a) / DAY, on = foes.filter(f => f.arrive <= a && !(f.ended && f.ended <= a) && !(f.leave && f.leave <= a)); life += days * (on.length ? -on.reduce((s, f) => s + rate(f.kind, lamps), 0) : SIEGE.heal); life = Math.max(0, Math.min(100, life)); }
  return life;
}
export const wanted = (lit, active) => lit < 1 ? 0 : Math.min(20, Math.max(1, Math.min(Math.ceil(lit * .3), 1 + Math.floor(active / 3))));
async function lit(db) { const o = new Map(); for (const r of await all(db, "SELECT hall, SUM(kind = 'visit') v, SUM(kind = 'pray') p, COUNT(DISTINCT user_id) n, MIN(day) d FROM lamp_log GROUP BY hall")) if (HALL_IDS.has(r.hall)) o.set(r.hall, { lamps: lampsOf(hallXp(r)), first: Date.parse(r.d + 'T00:00:00+08:00') }); return o; }
const paused = async db => Number(await db.prepare("SELECT v FROM lamp_meta WHERE k = 'siege_off'").first('v') || 0) === 1;
export async function pause(db, off) { await run(db, "INSERT INTO lamp_meta (k, v) VALUES ('siege_off', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v", off ? 1 : 0); if (off) { const t = Date.now(), L = await lit(db); for (const [hall, s] of L) await settle(db, hall, s.lamps, t); await run(db, 'UPDATE lamp_foe SET ended = ? WHERE ended = 0', t); } }
async function settle(db, hall, lamps, t) { const row = await one(db, 'SELECT * FROM lamp_life WHERE hall = ?', hall), foes = await all(db, 'SELECT * FROM lamp_foe WHERE hall = ? AND (ended = 0 OR ended > ?)', hall, row ? row.at : 0); const life = row ? lifeAt(row, foes, lamps, t) : foes.length ? lifeAt({ life: 100, at: Math.min(...foes.map(f => f.arrive), t) }, foes, lamps, t) : 100; return { life, foes }; }

// 需要時派出新的：巨人補到該有的數目；黑影每六小時擲一次骰子
async function spawn(db, L, t) {
  if (await paused(db) || !L.size) return; await run(db, "UPDATE lamp_foe SET ended = leave WHERE ended = 0 AND leave > 0 AND leave <= ?", t);
  const act = Number(await db.prepare('SELECT COUNT(DISTINCT user_id) n FROM lamp_log WHERE day >= ?').bind(today(t - 7 * DAY)).first('n') || 0), now = await all(db, 'SELECT * FROM lamp_foe WHERE ended = 0'), busy = new Set(now.map(f => f.hall)), past = await all(db, 'SELECT hall, MAX(ended) e FROM lamp_foe WHERE ended > ? GROUP BY hall', t - SIEGE.rest * DAY), quiet = new Set(past.map(p => p.hall));
  const free = [...L].filter(([h, s]) => !busy.has(h) && !quiet.has(h) && s.first < t - SIEGE.grace * DAY).map(([h]) => h), slot = Math.floor(t / (6 * H)), add = (id, hall, kind, born, arrive, leave) => run(db, 'INSERT OR IGNORE INTO lamp_foe (id, hall, kind, hp, born, arrive, leave, bearing) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM lamp_foe WHERE hall = ? AND ended = 0)', id, hall, kind, SIEGE.kinds[kind].hp, born, arrive, leave, Math.floor(rnd(id + 'b') * 360), hall);
  const take = seed => free.length ? free.splice(Math.floor(rnd(seed) * free.length), 1)[0] : null; let need = wanted(L.size, act) - now.filter(f => f.kind !== 'shadow').length;
  if (need > 0) { const id = 'g' + slot; const h = take(id); if (h) { const r = rnd(id + 'k'), kind = L.get(h).lamps >= 4 && r > .6 ? 'big' : r > .45 && act > 1 ? 'mid' : 'small'; await add(id, h, kind, t, t + SIEGE.walk * H, 0); } }
  if (rnd('s' + slot) < .55 && !now.some(f => f.kind === 'shadow')) { const id = 's' + slot, h = take(id); if (h) { const stay = SIEGE.sky[0] + rnd(id + 't') * (SIEGE.sky[1] - SIEGE.sky[0]); await add(id, h, 'shadow', t, t + 10 * 6e4, t + Math.round(stay * H)); } }
}
// 大家看到的樣子
export async function field(db, t = Date.now()) {
  await ensureSiege(db); const L = await lit(db); await spawn(db, L, t); const foes = await all(db, 'SELECT f.*, (SELECT COUNT(DISTINCT user_id) FROM lamp_blow b WHERE b.foe = f.id) helpers FROM lamp_foe f WHERE ended = 0 AND (leave = 0 OR leave > ?)', t), rows = new Map((await all(db, 'SELECT * FROM lamp_life')).map(r => [r.hall, r])), life = {};
  for (const [hall, s] of L) if (rows.has(hall) || foes.some(f => f.hall === hall)) { const v = (await settle(db, hall, s.lamps, t)).life; if (v < 99.5) life[hall] = Math.round(v * 10) / 10; }
  return { now: t, off: await paused(db), foes: foes.map(f => { const s = L.get(f.hall), v = life[f.hall] ?? 100, r = rate(f.kind, s ? s.lamps : 1); return { id: f.id, hall: f.hall, kind: f.kind, hp: f.hp, max: SIEGE.kinds[f.kind].hp, size: SIEGE.kinds[f.kind].size, born: f.born, arrive: f.arrive, leave: f.leave, bearing: f.bearing, helpers: f.helpers, dark: f.kind === 'shadow' ? 0 : Math.max(f.arrive, t) + v / r * DAY }; }), life };
}
export async function wallet(db, id) {
  await ensureSiege(db); const d = today(), [o, b] = await Promise.all([one(db, 'SELECT n FROM lamp_oil WHERE user_id = ?', id), all(db, 'SELECT kind, COUNT(*) n FROM lamp_blow WHERE user_id = ? AND day = ? GROUP BY kind', id, d)]), k = Object.fromEntries(b.map(r => [r.kind, r.n]));
  return { oil: o ? o.n : 0, oilLeft: Math.max(0, SIEGE.oil.perDay - (k.oil || 0)), fights: Math.max(0, SIEGE.fight.perDay - (k.fight || 0) - (k.here || 0)), wins: await winsOf(db, id) };
}
export const winsOf = async (db, id) => { await ensureSiege(db); return Number(await db.prepare('SELECT COUNT(DISTINCT b.foe) n FROM lamp_blow b JOIN lamp_foe f ON f.id = b.foe WHERE b.user_id = ? AND f.won = 1').bind(id).first('n') || 0); };
export const giveOil = (db, id, n) => run(db, 'INSERT INTO lamp_oil (user_id, n) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET n = MIN(?, n + excluded.n)', id, n, SIEGE.oil.max);
// 一下：先把燈臺算到現在再補，再打這裏的敵人
async function strike(db, id, hall, kind, dmg, mend, foeId = null) {
  const t = Date.now(), s = (await lit(db)).get(hall); if (!s) return { hit: 0, mend: 0, won: false }; const { life } = await settle(db, hall, s.lamps, t), v = Math.min(100, life + mend);
  const f = foeId ? await one(db, 'SELECT * FROM lamp_foe WHERE id = ? AND ended = 0', foeId) : await one(db, 'SELECT * FROM lamp_foe WHERE hall = ? AND ended = 0 AND (leave = 0 OR leave > ?)', hall, t), q = [db.prepare('INSERT INTO lamp_life (hall, life, at) VALUES (?, ?, ?) ON CONFLICT (hall) DO UPDATE SET life = excluded.life, at = excluded.at').bind(hall, v, t), db.prepare('INSERT INTO lamp_blow (foe, user_id, hall, kind, dmg, day, at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(f ? f.id : '', id, hall, kind, f ? dmg : 0, today(t), t)];
  if (f) q.push(db.prepare('UPDATE lamp_foe SET hp = MAX(0, hp - ?) WHERE id = ? AND ended = 0').bind(dmg, f.id)); await db.batch(q); let won = false; if (f) { const r = await run(db, 'UPDATE lamp_foe SET ended = ?, won = 1 WHERE id = ? AND hp <= 0 AND ended = 0', t, f.id); won = Boolean(r.meta && r.meta.changes); if (won) for (const h of await all(db, 'SELECT DISTINCT user_id FROM lamp_blow WHERE foe = ?', f.id)) await giveOil(db, h.user_id, SIEGE.oil.win); }
  return { hit: f ? Math.min(dmg, f.hp) : 0, mend: Math.round((v - life) * 10) / 10, won, kind: f && f.kind, was: Math.round(life * 10) / 10, life: Math.round(v * 10) / 10 };
}
// 打卡、禱告以後呼叫：領油、補燈臺、打退敵人
export async function afterLog(db, id, hall, kind) { await ensureSiege(db); await giveOil(db, id, SIEGE.oil[kind]); return { ...await strike(db, id, hall, kind, SIEGE.hit[kind], SIEGE.mend[kind]), oil: SIEGE.oil[kind] }; }
export const SIEGE_POSTS = ['siege/oil', 'siege/duel', 'siege/score'];
export async function act(db, id, path, body) {
  await ensureSiege(db); const w = await wallet(db, id), bad = (error, c = 409) => [c, { error, me: w }];
  if (path === 'siege/oil') { if (!HALL_IDS.has(body.hall)) return bad('bad_request', 400); if (w.oil < 1) return bad('no_oil'); if (w.oilLeft < 1) return bad('enough_today', 429); const r = await run(db, 'UPDATE lamp_oil SET n = n - 1 WHERE user_id = ? AND n > 0', id); if (!(r.meta && r.meta.changes)) return bad('no_oil'); const s = await strike(db, id, body.hall, 'oil', SIEGE.hit.oil, SIEGE.mend.oil); return [200, { ...s, me: await wallet(db, id) }]; }
  const foe = await one(db, 'SELECT * FROM lamp_foe WHERE id = ? AND ended = 0', String(body.foe || '')); if (!foe || (foe.leave && foe.leave <= Date.now())) return bad('gone', 404); if (w.fights < 1) return bad('tired', 429);
  if (path === 'siege/duel') { await run(db, 'INSERT INTO lamp_duel (user_id, foe, at) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET foe = excluded.foe, at = excluded.at', id, foe.id, Date.now()); return [200, { ok: true, me: w }]; }
  // 成績只收「開始過、時間合理」的一場，傷害有上限；今天在現場打過卡的人加倍
  const d = await one(db, 'SELECT * FROM lamp_duel WHERE user_id = ? AND foe = ?', id, foe.id), took = d ? Date.now() - d.at : 0; if (!d || took < SIEGE.fight.min || took > SIEGE.fight.max) return bad('bad_duel', 400); await run(db, 'DELETE FROM lamp_duel WHERE user_id = ?', id);
  const here = Boolean(await one(db, "SELECT 1 x FROM lamp_log WHERE user_id = ? AND hall = ? AND day = ? AND kind = 'visit'", id, foe.hall, today())), pts = Math.max(0, Math.min(SIEGE.fight.cap, Math.floor(Number(body.hits) || 0))) * (here ? 2 : 1), s = await strike(db, id, foe.hall, here ? 'here' : 'fight', pts, pts * .25, foe.id); return [200, { ...s, here, me: await wallet(db, id) }];
}
export async function adminField(db) { const f = await field(db); return { ...f, done: await all(db, "SELECT f.id, f.hall, f.kind, f.born, f.ended, f.won, (SELECT COUNT(DISTINCT user_id) FROM lamp_blow b WHERE b.foe = f.id) helpers, (SELECT COALESCE(SUM(dmg), 0) FROM lamp_blow b WHERE b.foe = f.id) dmg FROM lamp_foe f WHERE ended > 0 ORDER BY ended DESC LIMIT 100") }; }
