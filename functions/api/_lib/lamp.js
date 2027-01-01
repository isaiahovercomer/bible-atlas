// 看見金燈臺：會所的光和個人的經驗值。全部由記錄算出來，不另外存分數，規則改了舊記錄會一起重算。
export const RULE = { visit: 10, pray: 3, person: 20, first: 50, sets: [[5, 100], [10, 200], [30, 500], [50, 800], [100, 1500], [200, 3000], [362, 8000]], lamps: [1, 60, 150, 350, 800, 1800, 4000], prayDay: 40 };
export const hallXp = ({ v, p, n }) => v * RULE.visit + p * RULE.pray + n * RULE.person;
export const lampsOf = xp => RULE.lamps.filter(q => xp >= q).length;
export const personXp = ({ visits, prays, places }) => visits * RULE.visit + prays * RULE.pray + places * RULE.first + RULE.sets.reduce((s, [n, x]) => s + (places >= n ? x : 0), 0);
export const levelOf = xp => 1 + Math.floor(Math.sqrt(xp / 50));
export const levelAt = lv => (lv - 1) ** 2 * 50;
// 一天照臺灣的日期算
export const today = (t = Date.now()) => new Date(t + 8 * 3600e3).toISOString().slice(0, 10);
export const since = (range, t = Date.now()) => { const d = today(t); if (range === 'month') return d.slice(0, 8) + '01'; if (range === 'week') { const w = (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7; return today(t - w * 864e5); } return ''; };

import { OLD_HALL } from './halls.js';
let made = null, making = null;
export function ensure(db) {
  if (made === db) return making; made = db;
  return making = db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_log (user_id TEXT NOT NULL, hall TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL CHECK (kind IN ('visit','pray')), at TEXT NOT NULL, PRIMARY KEY (user_id, hall, day))"),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_lamp_hall ON lamp_log (hall, day)'),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_lamp_day ON lamp_log (day)'),
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_people (user_id TEXT PRIMARY KEY, nick TEXT NOT NULL DEFAULT '', show INTEGER NOT NULL DEFAULT 0)"),
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_review (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, hall TEXT NOT NULL, stars INTEGER NOT NULL, text TEXT NOT NULL DEFAULT '', tags TEXT NOT NULL DEFAULT '', photos TEXT NOT NULL DEFAULT '', hidden INTEGER NOT NULL DEFAULT 0, day TEXT NOT NULL, at TEXT NOT NULL, UNIQUE (user_id, hall))"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_lamp_review_hall ON lamp_review (hall, at DESC)"),
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_photo (id TEXT PRIMARY KEY, review TEXT NOT NULL, type TEXT NOT NULL, data TEXT NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_lamp_photo_review ON lamp_photo (review)"),
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_report (review TEXT NOT NULL, user_id TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (review, user_id))"),
    db.prepare('CREATE TABLE IF NOT EXISTS lamp_meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS lamp_visits (owner TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, hall TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY(owner, hall))'),
  ]).then(() => tidy(db)).catch(e => { made = null; throw e; });
}
// 合併：/lampstand/ 以前的打卡（lamp_visits）抄進 lamp_log，只抄還沒抄過的；座標校正而換掉的會所編號改成新的
async function tidy(db) {
  const last = Number(await db.prepare("SELECT v FROM lamp_meta WHERE k = 'visits'").first('v') || 0), top = Number(await db.prepare('SELECT MAX(rowid) m FROM lamp_visits').first('m') || 0);
  if (top > last) await db.batch([
    db.prepare("INSERT INTO lamp_log (user_id, hall, day, kind, at) SELECT owner, hall, day, 'visit', day || 'T04:00:00.000Z' FROM lamp_visits WHERE rowid > ? AND rowid <= ? ON CONFLICT (user_id, hall, day) DO UPDATE SET kind = 'visit'").bind(last, top),
    db.prepare("INSERT INTO lamp_meta (k, v) VALUES ('visits', ?) ON CONFLICT (k) DO UPDATE SET v = MAX(v, excluded.v)").bind(top),
  ]);
  const ids = Object.keys(OLD_HALL), marks = ids.map(() => '?').join(), used = (await db.prepare(`SELECT hall FROM lamp_log WHERE hall IN (${marks}) GROUP BY hall`).bind(...ids).all()).results || [], seen = (await db.prepare(`SELECT hall FROM lamp_review WHERE hall IN (${marks}) GROUP BY hall`).bind(...ids).all()).results || [];
  // 同一人同一天新舊編號都有時留新的一筆，舊的那筆是打卡就把新的升成打卡
  const q = used.flatMap(({ hall }) => { const to = OLD_HALL[hall]; return [db.prepare("INSERT INTO lamp_log (user_id, hall, day, kind, at) SELECT user_id, ?, day, kind, at FROM lamp_log WHERE hall = ? ON CONFLICT (user_id, hall, day) DO UPDATE SET kind = 'visit' WHERE excluded.kind = 'visit'").bind(to, hall), db.prepare('DELETE FROM lamp_log WHERE hall = ?').bind(hall)]; });
  for (const { hall } of seen) q.push(db.prepare('UPDATE OR IGNORE lamp_review SET hall = ? WHERE hall = ?').bind(OLD_HALL[hall], hall));
  if (q.length) await db.batch(q);
}
// 記一筆：今天在這裏打卡或禱告
export const mark = (db, id, hall, kind, at = new Date().toISOString()) => db.prepare("INSERT INTO lamp_log (user_id, hall, day, kind, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, hall, day) DO UPDATE SET kind = 'visit', at = excluded.at WHERE excluded.kind = 'visit'").bind(id, hall, today(), kind, at).run();
// 每個會所：打卡次數 v、禱告次數 p、來過或禱告過的人數 n
export async function hallStats(db, from = '') {
  const { results } = await db.prepare("SELECT hall, SUM(kind = 'visit') v, SUM(kind = 'pray') p, COUNT(DISTINCT user_id) n FROM lamp_log WHERE day >= ? GROUP BY hall").bind(from).all();
  const o = {}; for (const r of results || []) o[r.hall] = { v: r.v, p: r.p, n: r.n }; return o;
}
// 帳號合併過的，舊編號的記錄也算在一起；同一天同一處只算一次
export async function personLog(db, id, wins = 0) {
  const { results } = await db.prepare("SELECT hall, day, MAX(kind) kind FROM lamp_log WHERE user_id = ?1 OR user_id IN (SELECT id FROM users WHERE merged_into = ?1) GROUP BY hall, day ORDER BY day").bind(id).all();
  const halls = {}, d = today(); let visits = 0, prays = 0;
  for (const r of results || []) { const h = halls[r.hall] ||= { v: 0, p: 0, first: null, today: null }; if (r.kind === 'visit') { h.v++; visits++; h.first ||= r.day; } else { h.p++; prays++; } if (r.day === d) h.today = r.kind; }
  const places = Object.values(halls).filter(h => h.v).length, xp = personXp({ visits, prays, places }) + wins * 15, level = levelOf(xp);
  return { halls, visits, prays, places, xp, level, from: levelAt(level), next: levelAt(level + 1), prayedToday: Object.values(halls).filter(h => h.today === 'pray').length };
}

// 個人排行：到過最多會所的在前，一樣多的比打卡次數。只列出自己願意上榜的人；自己的名次另外算
export async function people(db, from, meId) {
  const { results } = await db.prepare(`SELECT COALESCE(u.merged_into, l.user_id) uid, COUNT(DISTINCT l.hall) places, COUNT(*) visits, (SELECT COUNT(*) FROM lamp_star s WHERE s.taker = COALESCE(u.merged_into, l.user_id)) stars FROM lamp_log l LEFT JOIN users u ON u.id = l.user_id WHERE l.kind = 'visit' AND l.day >= ? AND COALESCE(u.status, 'active') = 'active' GROUP BY uid ORDER BY places DESC, visits DESC, uid LIMIT 5000`).bind(from).all();
  const all = results || [], shown = new Map(((await db.prepare("SELECT p.user_id, p.nick, u.display_name FROM lamp_people p JOIN users u ON u.id = p.user_id WHERE p.show = 1 AND u.merged_into IS NULL AND u.status = 'active'").all()).results || []).map(r => [r.user_id, r.nick || r.display_name || '一位弟兄姊妹']));
  const i = meId ? all.findIndex(r => r.uid === meId) : -1, same = (a, b) => a.places === b.places && a.visits === b.visits;
  return { list: all.filter(r => shown.has(r.uid)).slice(0, 100).map(r => ({ name: shown.get(r.uid), places: r.places, visits: r.visits, stars: r.stars, ...(r.uid === meId && { me: true }) })), total: all.length, mine: i < 0 ? null : { no: all.findIndex(r => same(r, all[i])) + 1, places: all[i].places, visits: all[i].visits } };
}

// ---- 評論 ----
export const TAGS = ['好停車', '近車站', '無障礙', '有兒童聚會', '有飯食', '安靜'];
export const LIMIT = { text: 500, nick: 20, photos: 3, photo: 700000, reports: 2 };
export const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
// 只收真的是 JPEG 或 WebP 的內容（看檔頭，不看對方說它是甚麼）
export function photoOf(url) {
  const m = /^data:image\/(?:jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(typeof url === 'string' && url.length <= LIMIT.photo ? url : ''); if (!m) return null; let h; try { h = atob(m[1].slice(0, 16)); } catch { return null; }
  const type = h.startsWith('\xff\xd8\xff') ? 'image/jpeg' : h.startsWith('RIFF') && h.slice(8, 12) === 'WEBP' ? 'image/webp' : null; return type && { type, data: m[1] };
}
export const starStats = async db => { const o = {}; for (const r of (await db.prepare('SELECT hall, AVG(stars) s, COUNT(*) c FROM lamp_review WHERE hidden = 0 GROUP BY hall').all()).results || []) o[r.hall] = [Math.round(r.s * 10) / 10, r.c]; return o; };
const idsOf = async (db, id) => [id, ...((await db.prepare('SELECT id FROM users WHERE merged_into = ?').bind(id).all()).results || []).map(r => r.id)];
export async function reviews(db, hall, me) {
  const mine = me ? new Set(await idsOf(db, me.id)) : new Set(), rows = (await db.prepare(`SELECT r.*, COALESCE(NULLIF(p.nick, ''), u.display_name, '') name, (SELECT COUNT(*) FROM lamp_log l WHERE l.user_id = r.user_id AND l.hall = r.hall AND l.kind = 'visit') visits, (SELECT COUNT(*) FROM lamp_report q WHERE q.review = r.id) reports FROM lamp_review r LEFT JOIN lamp_people p ON p.user_id = r.user_id LEFT JOIN users u ON u.id = r.user_id WHERE r.hall = ? ORDER BY r.at DESC LIMIT 200`).bind(hall).all()).results || [];
  const open = rows.filter(r => !r.hidden);
  return { n: open.length, avg: open.length ? Math.round(open.reduce((s, r) => s + r.stars, 0) / open.length * 10) / 10 : 0, admin: Boolean(me && me.admin), list: rows.filter(r => !r.hidden || mine.has(r.user_id) || (me && me.admin)).map(r => ({ id: r.id, name: r.name || '一位弟兄姊妹', stars: r.stars, text: r.text, tags: r.tags ? r.tags.split(',') : [], photos: r.photos ? r.photos.split(',') : [], day: r.day, visits: r.visits, ...(mine.has(r.user_id) && { mine: true }), ...(r.hidden && { hidden: true }), ...(me && me.admin && { reports: r.reports }) })) };
}
export async function saveReview(db, id, body) {
  const stars = Number(body.stars), text = clean(body.text, LIMIT.text), tags = TAGS.filter(t => Array.isArray(body.tags) && body.tags.includes(t)).join(','), nick = clean(body.nick, LIMIT.nick).replace(/\n/g, ' '); if (!Number.isInteger(stars) || stars < 1 || stars > 5) return { error: 'bad_stars' };
  const ids = await idsOf(db, id), old = await db.prepare(`SELECT * FROM lamp_review WHERE hall = ? AND user_id IN (${ids.map(() => '?').join()}) LIMIT 1`).bind(body.hall, ...ids).first(), had = old && old.photos ? old.photos.split(',') : [], want = Array.isArray(body.photos) ? body.photos : []; if (want.length > LIMIT.photos) return { error: 'too_many_photos' };
  const rid = old ? old.id : crypto.randomUUID(), keep = [], add = []; for (const p of want) { if (had.includes(p)) { keep.push(p); continue; } const f = photoOf(p); if (!f) return { error: 'bad_photo' }; const pid = crypto.randomUUID(); keep.push(pid); add.push(db.prepare('INSERT INTO lamp_photo (id, review, type, data) VALUES (?, ?, ?, ?)').bind(pid, rid, f.type, f.data)); }
  const gone = had.filter(p => !keep.includes(p)).map(p => db.prepare('DELETE FROM lamp_photo WHERE id = ?').bind(p)), now = new Date().toISOString();
  await db.batch([...gone, ...add, old ? db.prepare('UPDATE lamp_review SET stars = ?, text = ?, tags = ?, photos = ?, day = ?, at = ? WHERE id = ?').bind(stars, text, tags, keep.join(), today(), now, rid) : db.prepare('INSERT INTO lamp_review (id, user_id, hall, stars, text, tags, photos, hidden, day, at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)').bind(rid, id, body.hall, stars, text, tags, keep.join(), today(), now), ...(nick ? [db.prepare('INSERT INTO lamp_people (user_id, nick) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET nick = excluded.nick').bind(id, nick)] : [])]);
  return { ok: true };
}
export const dropReview = (db, rid) => db.batch(['DELETE FROM lamp_photo WHERE review = ?', 'DELETE FROM lamp_report WHERE review = ?', 'DELETE FROM lamp_review WHERE id = ?'].map(q => db.prepare(q).bind(rid)));
export const isMine = async (db, id, r) => (await idsOf(db, id)).includes(r.user_id);
