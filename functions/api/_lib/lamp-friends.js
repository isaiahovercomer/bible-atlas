// 看見金燈臺：現場互給星星、好友、分享位置。
// 原則：全部預設關閉；要本人打開「看得見我」才會被同在一處的人看到，看人的人自己也要打開；好友要兩邊同意；
// 位置只留最新一筆、只到約一百公尺；可以選一小時、八小時或一直開着，關閉或到期就刪掉，超過一天沒更新的不給看。好友和系統代理看得到，頁面上有寫明。
import { LIMIT, clean, today } from './lamp.js';
import { hallId } from './halls.js';
export const HERE_MIN = 30, PLACE_MIN = [60, 480], ALWAYS = '9999-12-31T00:00:00.000Z', FRESH = 864e5, MAX = { asks: 30, friends: 300 };
const iso = (ms = 0) => new Date(Date.now() + ms).toISOString(), ABC = 'abcdefghjkmnpqrstuvwxyz23456789', newCode = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => ABC[b % ABC.length]).join('');
const all = async (db, q, ...b) => (await db.prepare(q).bind(...b).all()).results || [], one = (db, q, ...b) => db.prepare(q).bind(...b).first(), run = (db, q, ...b) => db.prepare(q).bind(...b).run();
const NAME = "COALESCE(NULLIF(p.nick, ''), u.display_name, '一位弟兄姊妹') name", OK = "u.status = 'active' AND u.merged_into IS NULL";
let made = null, making = null;
export function ensureFriends(db) {
  if (made === db) return making; made = db;
  return making = db.batch([
    "CREATE TABLE IF NOT EXISTS lamp_card (user_id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, visits INTEGER NOT NULL DEFAULT 0, until TEXT NOT NULL DEFAULT '', x REAL, y REAL, at TEXT NOT NULL DEFAULT '')",
    'CREATE TABLE IF NOT EXISTS lamp_here (user_id TEXT PRIMARY KEY, hall TEXT NOT NULL, until TEXT NOT NULL)', 'CREATE INDEX IF NOT EXISTS idx_lamp_here ON lamp_here (hall, until)',
    'CREATE TABLE IF NOT EXISTS lamp_star (giver TEXT NOT NULL, taker TEXT NOT NULL, day TEXT NOT NULL, hall TEXT NOT NULL, PRIMARY KEY (giver, taker, day))', 'CREATE INDEX IF NOT EXISTS idx_lamp_star ON lamp_star (taker)',
    "CREATE TABLE IF NOT EXISTS lamp_friend (a TEXT NOT NULL, b TEXT NOT NULL, state TEXT NOT NULL CHECK (state IN ('ask','ok','no')), hide INTEGER NOT NULL DEFAULT 0, day TEXT NOT NULL, PRIMARY KEY (a, b))", 'CREATE INDEX IF NOT EXISTS idx_lamp_friend ON lamp_friend (b, state)',
    "CREATE TABLE IF NOT EXISTS lamp_suggest (user_id TEXT PRIMARY KEY, hall TEXT NOT NULL DEFAULT '', at TEXT NOT NULL)",
  ].map(q => db.prepare(q))).catch(e => { made = null; throw e; });
}
export const FORGET = ['DELETE FROM lamp_suggest WHERE user_id = ?', 'DELETE FROM lamp_card WHERE user_id = ?', 'DELETE FROM lamp_here WHERE user_id = ?', 'DELETE FROM lamp_star WHERE giver = ?', 'DELETE FROM lamp_star WHERE taker = ?', 'DELETE FROM lamp_friend WHERE a = ?', 'DELETE FROM lamp_friend WHERE b = ?'];
export const starsOf = async (db, id) => Number(await db.prepare('SELECT COUNT(*) n FROM lamp_star WHERE taker = ?').bind(id).first('n') || 0);
async function card(db, id) { let c = await one(db, 'SELECT * FROM lamp_card WHERE user_id = ?', id); if (!c) { await run(db, 'INSERT OR IGNORE INTO lamp_card (user_id, code) VALUES (?, ?)', id, newCode()); c = await one(db, 'SELECT * FROM lamp_card WHERE user_id = ?', id); } return c; }
const byCode = (db, code) => one(db, `SELECT u.id, ${NAME} FROM lamp_card c JOIN users u ON u.id = c.user_id LEFT JOIN lamp_people p ON p.user_id = u.id WHERE c.code = ? AND ${OK}`, String(code || ''));
const bond = async (db, a, b) => (await one(db, 'SELECT state FROM lamp_friend WHERE a = ? AND b = ?', a, b) || {}).state || '';

async function hereList(db, id) {
  const me = await one(db, 'SELECT hall, until FROM lamp_here WHERE user_id = ? AND until > ?', id, iso()); if (!me) return { on: false, stars: await starsOf(db, id) };
  const rows = await all(db, `SELECT c.code, ${NAME}, (SELECT COUNT(*) FROM lamp_star s WHERE s.taker = h.user_id) stars, EXISTS (SELECT 1 FROM lamp_star s WHERE s.giver = ?1 AND s.taker = h.user_id AND s.day = ?4) given, EXISTS (SELECT 1 FROM lamp_star s WHERE s.giver = h.user_id AND s.taker = ?1 AND s.day = ?4) got, (SELECT state FROM lamp_friend f WHERE f.a = ?1 AND f.b = h.user_id) mine, (SELECT state FROM lamp_friend f WHERE f.a = h.user_id AND f.b = ?1) theirs
    FROM lamp_here h JOIN lamp_card c ON c.user_id = h.user_id JOIN users u ON u.id = h.user_id LEFT JOIN lamp_people p ON p.user_id = h.user_id WHERE h.hall = ?2 AND h.until > ?3 AND h.user_id <> ?1 AND ${OK} ORDER BY h.until DESC LIMIT 60`, id, me.hall, iso(), today());
  // 對方拒絕過，也只顯示「已送出」，不讓人知道被拒絕
  return { on: true, hall: me.hall, until: me.until, stars: await starsOf(db, id), list: rows.map(r => ({ code: r.code, name: r.name, stars: r.stars, given: Boolean(r.given), got: Boolean(r.got), friend: r.mine === 'ok' ? 'ok' : r.mine ? 'sent' : r.theirs === 'ask' ? 'asked' : '' })) };
}
async function friends(db, id) {
  await run(db, "UPDATE lamp_card SET x = NULL, y = NULL, at = '', until = '' WHERE until <> '' AND until <= ?", iso());
  const c = await card(db, id), rows = await all(db, `SELECT u.id, c.code, ${NAME}, f.hide mine_hide, g.hide, c.visits, c.until, c.x, c.y, c.at, (SELECT COUNT(*) FROM lamp_star s WHERE s.taker = u.id) stars FROM lamp_friend f JOIN lamp_friend g ON g.a = f.b AND g.b = f.a AND g.state = 'ok' JOIN users u ON u.id = f.b JOIN lamp_card c ON c.user_id = u.id LEFT JOIN lamp_people p ON p.user_id = u.id WHERE f.a = ? AND f.state = 'ok' AND ${OK} ORDER BY name`, id);
  const asks = await all(db, `SELECT c.code, ${NAME} FROM lamp_friend f JOIN users u ON u.id = f.a JOIN lamp_card c ON c.user_id = u.id LEFT JOIN lamp_people p ON p.user_id = u.id WHERE f.b = ? AND f.state = 'ask' AND ${OK} ORDER BY f.day DESC LIMIT 50`, id), seen = rows.filter(r => r.visits && !r.hide).map(r => r.id), log = {};
  if (seen.length) for (const l of await all(db, `SELECT user_id, hall, day FROM (SELECT user_id, hall, day, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day DESC, at DESC) n FROM lamp_log WHERE kind = 'visit' AND user_id IN (SELECT value FROM json_each(?))) WHERE n <= 5 ORDER BY day DESC`, JSON.stringify(seen))) (log[l.user_id] ||= []).push({ hall: l.hall, day: l.day });
  return { code: c.code, stars: await starsOf(db, id), share: { visits: Boolean(c.visits), until: c.until > iso() ? c.until : '', always: c.until === ALWAYS }, asks, list: rows.map(r => ({ code: r.code, name: r.name, stars: r.stars, hidden: Boolean(r.mine_hide), ...(r.visits && !r.hide && { visits: log[r.id] || [] }), ...(!r.hide && r.x != null && r.until > iso() && r.at > iso(-FRESH) && { place: { x: r.x, y: r.y, at: r.at } }) })) };
}
// 好友推薦：自己也打開，才看得到別人（看得到的是名字、常去的會所、人氣、共同好友幾位）。離得近的、共同好友多的在前面
const spot = h => { const p = String(h || '').split(',').map(Number); return p.length === 2 && p.every(Number.isFinite) ? p : null; }, kmTo = (a, b) => a && b ? Math.hypot((a[0] - b[0]) * 101.6, (a[1] - b[1]) * 110.9) : null;
async function suggest(db, id, sort) {
  const me = await one(db, 'SELECT hall FROM lamp_suggest WHERE user_id = ?', id), total = Number(await db.prepare(`SELECT COUNT(*) n FROM lamp_suggest g JOIN users u ON u.id = g.user_id WHERE g.user_id <> ? AND ${OK}`).bind(id).first('n') || 0);
  if (!me) { const h = await one(db, "SELECT hall, COUNT(*) n, MAX(day) d FROM lamp_log WHERE user_id = ? AND kind = 'visit' GROUP BY hall ORDER BY n DESC, d DESC LIMIT 1", id); return { on: false, total, hall: h ? h.hall : '' }; }
  const rows = await all(db, `SELECT c.code, ${NAME}, g.hall, g.at, (SELECT COUNT(*) FROM lamp_star s WHERE s.taker = u.id) stars, (SELECT COUNT(*) FROM lamp_friend a JOIN lamp_friend b ON b.a = a.b AND b.b = u.id AND b.state = 'ok' WHERE a.a = ?1 AND a.state = 'ok') mutual, (SELECT state FROM lamp_friend f WHERE f.a = ?1 AND f.b = u.id) mine, (SELECT state FROM lamp_friend f WHERE f.a = u.id AND f.b = ?1) theirs
    FROM lamp_suggest g JOIN users u ON u.id = g.user_id JOIN lamp_card c ON c.user_id = u.id LEFT JOIN lamp_people p ON p.user_id = u.id WHERE g.user_id <> ?1 AND ${OK} ORDER BY g.at DESC LIMIT 1000`, id), at = spot(me.hall);
  const L = rows.filter(r => r.mine !== 'ok' && r.theirs !== 'no').map(r => { const km = kmTo(at, spot(r.hall)); return { code: r.code, name: r.name, hall: r.hall, stars: r.stars, mutual: r.mutual, km: km === null ? null : Math.round(km), friend: r.mine ? 'sent' : r.theirs === 'ask' ? 'asked' : '', w: (km === null ? 400 : km) - Math.min(4, r.mutual) * 15 }; });
  if (sort !== 'new') L.sort((a, b) => a.w - b.w); return { on: true, total, hall: me.hall, list: L.slice(0, 100).map(({ w, ...r }) => r) };
}
export const GETS = ['friend/suggest', 'here', 'friends', 'friend/who'], POSTS = ['friend/suggest', 'here', 'star', 'friend/ask', 'friend/answer', 'friend/remove', 'friend/hide', 'friend/newcode', 'share', 'place'];
export async function social(db, id, path, method, body, url) {
  await ensureFriends(db); const bad = (error, c = 400) => [c, { error }];
  if (method === 'GET') { if (path === 'here') return [200, await hereList(db, id)]; if (path === 'friends') return [200, await friends(db, id)]; if (path === 'friend/suggest') { await card(db, id); return [200, await suggest(db, id, url.searchParams.get('sort'))]; } const w = await byCode(db, url.searchParams.get('code')); return w ? [200, { name: w.name, me: w.id === id, state: await bond(db, id, w.id) === 'ok' ? 'ok' : '' }] : bad('not_found', 404); }
  await card(db, id);
  if (path === 'here') {
    if (!body.on) { await run(db, 'DELETE FROM lamp_here WHERE user_id = ?', id); return [200, await hereList(db, id)]; }
    if (!body.hall || !await one(db, "SELECT 1 x FROM lamp_log WHERE user_id = ? AND hall = ? AND day = ? AND kind = 'visit'", id, body.hall, today())) return bad('not_here', 409);
    const nick = clean(body.nick, LIMIT.nick).replace(/\n/g, ' '); if (!nick) return bad('need_name');
    await db.batch([db.prepare('DELETE FROM lamp_here WHERE until <= ?').bind(iso()), db.prepare('INSERT INTO lamp_people (user_id, nick) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET nick = excluded.nick').bind(id, nick), db.prepare('INSERT INTO lamp_here (user_id, hall, until) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET hall = excluded.hall, until = excluded.until').bind(id, body.hall, iso(HERE_MIN * 6e4))]); return [200, await hereList(db, id)];
  }
  if (path === 'friend/suggest') {
    if (!body.on) { await run(db, 'DELETE FROM lamp_suggest WHERE user_id = ?', id); return [200, await suggest(db, id)]; }
    const nick = clean(body.nick, LIMIT.nick).replace(/\n/g, ' '), hall = body.hall ? hallId(body.hall) : ''; if (!nick) return bad('need_name'); if (body.hall && !hall) return bad('bad_request');
    await db.batch([db.prepare('INSERT INTO lamp_people (user_id, nick) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET nick = excluded.nick').bind(id, nick), db.prepare('INSERT INTO lamp_suggest (user_id, hall, at) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET hall = excluded.hall').bind(id, hall, iso())]); return [200, await suggest(db, id)];
  }
  if (path === 'share') {
    if (typeof body.visits === 'boolean') await run(db, 'UPDATE lamp_card SET visits = ? WHERE user_id = ?', body.visits ? 1 : 0, id);
    if (body.minutes === 0) await run(db, "UPDATE lamp_card SET until = '', x = NULL, y = NULL, at = '' WHERE user_id = ?", id); else if (body.minutes === 'always') await run(db, 'UPDATE lamp_card SET until = ? WHERE user_id = ?', ALWAYS, id); else if (PLACE_MIN.includes(body.minutes)) await run(db, 'UPDATE lamp_card SET until = ? WHERE user_id = ?', iso(body.minutes * 6e4), id); return [200, await friends(db, id)];
  }
  if (path === 'place') { const x = body.x, y = body.y; if (typeof x !== 'number' || typeof y !== 'number' || !(Math.abs(x) <= 180 && Math.abs(y) <= 85)) return bad('bad_request'); const r = (v) => Math.round(v * 1000) / 1000, c = await one(db, 'SELECT until FROM lamp_card WHERE user_id = ?', id); if (!(c.until > iso())) return bad('not_sharing', 409); await run(db, 'UPDATE lamp_card SET x = ?, y = ?, at = ? WHERE user_id = ? AND until > ?', r(x), r(y), iso(), id, iso()); return [200, { ok: true, until: c.until }]; }
  if (path === 'friend/newcode') { await run(db, 'UPDATE lamp_card SET code = ? WHERE user_id = ?', newCode(), id); return [200, await friends(db, id)]; }
  const w = await byCode(db, body.code); if (!w) return bad('not_found', 404); if (w.id === id) return bad('self');
  if (path === 'star') {
    const same = await one(db, 'SELECT a.hall FROM lamp_here a JOIN lamp_here b ON b.hall = a.hall WHERE a.user_id = ? AND b.user_id = ? AND a.until > ? AND b.until > ?', id, w.id, iso(), iso()); if (!same) return bad('not_together', 409);
    await run(db, 'INSERT OR IGNORE INTO lamp_star (giver, taker, day, hall) VALUES (?, ?, ?, ?)', id, w.id, today(), same.hall); return [200, await hereList(db, id)];
  }
  const mine = await bond(db, id, w.id), theirs = await bond(db, w.id, id), put = (a, b, s) => db.prepare('INSERT INTO lamp_friend (a, b, state, day) VALUES (?, ?, ?, ?) ON CONFLICT (a, b) DO UPDATE SET state = excluded.state, day = excluded.day').bind(a, b, s, today());
  if (path === 'friend/ask') {
    if (mine === 'ok') return [200, { state: 'ok', name: w.name }]; if (theirs === 'ask') { await db.batch([put(id, w.id, 'ok'), put(w.id, id, 'ok')]); return [200, { state: 'ok', name: w.name }]; } if (mine) return [200, { state: 'sent', name: w.name }];
    if (Number((await one(db, "SELECT COUNT(*) n FROM lamp_friend WHERE a = ? AND state <> 'ok' AND day = ?", id, today())).n) >= MAX.asks || Number((await one(db, "SELECT COUNT(*) n FROM lamp_friend WHERE a = ? AND state = 'ok'", id)).n) >= MAX.friends) return bad('too_many', 429);
    // 自己以前拒絕過對方、現在反過來邀請，等於改變主意：清掉舊的拒絕
    await db.batch([...(theirs === 'no' ? [db.prepare('DELETE FROM lamp_friend WHERE a = ? AND b = ?').bind(w.id, id)] : []), put(id, w.id, 'ask')]); return [200, { state: 'sent', name: w.name }];
  }
  if (path === 'friend/answer') { if (theirs !== 'ask') return bad('no_ask', 409); await db.batch(body.ok ? [put(id, w.id, 'ok'), put(w.id, id, 'ok')] : [put(w.id, id, 'no')]); }
  else if (path === 'friend/remove') await run(db, 'DELETE FROM lamp_friend WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)', id, w.id);
  else await run(db, "UPDATE lamp_friend SET hide = ? WHERE a = ? AND b = ? AND state = 'ok'", body.on ? 1 : 0, id, w.id);
  return [200, await friends(db, id)];
}
