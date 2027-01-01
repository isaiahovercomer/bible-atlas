// 看見金燈臺的管理後台：總覽、人員、記錄、評論。呼叫之前已經確認是系統代理。
import { today, personXp, levelOf } from './lamp.js';
import { oddOnes } from './lamp-spot.js';
const all = async (db, q, ...b) => (await db.prepare(q).bind(...b).all()).results || [], one = (db, q, ...b) => db.prepare(q).bind(...b).first(), ago = n => today(Date.now() - n * 864e5);
const WHO = "COALESCE(NULLIF(p.nick, ''), u.display_name, '') name, u.display_name account, u.email, u.provider", JOIN = 'LEFT JOIN users u ON u.id = COALESCE((SELECT m.merged_into FROM users m WHERE m.id = l.user_id), l.user_id) LEFT JOIN lamp_people p ON p.user_id = u.id';
const page = u => { const size = Math.min(5000, Math.max(1, Number.parseInt(u.get('size'), 10) || 50)); return { size, off: (Math.max(1, Number.parseInt(u.get('page'), 10) || 1) - 1) * size }; };

export async function overview(db) {
  const span = d => one(db, "SELECT COALESCE(SUM(kind = 'visit'), 0) visits, COALESCE(SUM(kind = 'pray'), 0) prays, COUNT(DISTINCT user_id) people, COUNT(DISTINCT hall) halls FROM lamp_log WHERE day >= ?", d);
  const [t, w, m, a, days, rv, ph, rp, sh] = await Promise.all([span(today()), span(ago(6)), span(ago(29)), span(''), all(db, "SELECT day, SUM(kind = 'visit') visits, SUM(kind = 'pray') prays FROM lamp_log WHERE day >= ? GROUP BY day", ago(29)), one(db, 'SELECT COUNT(*) n, COALESCE(SUM(hidden), 0) hidden, AVG(stars) avg FROM lamp_review'), one(db, 'SELECT COUNT(*) n, COALESCE(SUM(LENGTH(data)), 0) size FROM lamp_photo'), one(db, 'SELECT COUNT(DISTINCT review) n FROM lamp_report'), one(db, 'SELECT COUNT(*) n FROM lamp_people WHERE show = 1')]), st = await one(db, "SELECT (SELECT COUNT(*) FROM lamp_star) stars, (SELECT COUNT(*) FROM lamp_friend WHERE state = 'ok') / 2 pairs");
  const D = new Map(days.map(d => [d.day, d])); return { today: t, week: w, month: m, all: a, days: Array.from({ length: 30 }, (_, i) => { const d = ago(29 - i); return D.get(d) || { day: d, visits: 0, prays: 0 }; }), reviews: { n: rv.n, hidden: rv.hidden, avg: rv.avg ? Math.round(rv.avg * 10) / 10 : 0, reported: rp.n }, photos: { n: ph.n, bytes: ph.size }, onBoard: sh.n, stars: st.stars, pairs: st.pairs };
}
export async function persons(db) {
  const rows = await all(db, `SELECT u.id, ${WHO}, u.status, COALESCE(p.show, 0) show, SUM(l.kind = 'visit') visits, SUM(l.kind = 'pray') prays, COUNT(DISTINCT CASE WHEN l.kind = 'visit' THEN l.hall END) places, MIN(l.day) first, MAX(l.day) last, (SELECT COUNT(*) FROM lamp_review r WHERE r.user_id = u.id) reviews FROM lamp_log l ${JOIN} WHERE u.id IS NOT NULL GROUP BY u.id ORDER BY places DESC, visits DESC LIMIT 5000`);
  return { list: rows.map(r => { const xp = personXp(r); return { ...r, xp, level: levelOf(xp) }; }) };
}
// 好友和分享：每個人的人氣、好友數、有沒有分享、最後的位置（只有本人正在分享時才有）
export async function pals(db) {
  const now = new Date().toISOString(), rows = await all(db, `SELECT u.id, ${WHO}, u.status, l.visits shareVisits, l.until, l.x, l.y, l.at, (SELECT COUNT(*) FROM lamp_star s WHERE s.taker = u.id) stars, (SELECT COUNT(*) FROM lamp_star s WHERE s.giver = u.id) gave, (SELECT COUNT(*) FROM lamp_friend f WHERE f.a = u.id AND f.state = 'ok') friends, (SELECT h.hall FROM lamp_here h WHERE h.user_id = u.id AND h.until > ?) here FROM lamp_card l JOIN users u ON u.id = l.user_id LEFT JOIN lamp_people p ON p.user_id = u.id ORDER BY stars DESC, friends DESC LIMIT 5000`, now);
  return { list: rows.map(({ until, x, y, at, ...r }) => ({ ...r, share: until > now ? (until > '9999' ? 'always' : until) : '', ...(until > now && x != null && { place: { x, y, at } }) })) };
}
export async function records(db, u) {
  const w = [], b = [], add = (q, ...v) => { w.push(q); b.push(...v); }; if (u.get('hall')) add('l.hall = ?', u.get('hall')); if (u.get('user')) add('u.id = ?', u.get('user')); if (['visit', 'pray'].includes(u.get('kind'))) add('l.kind = ?', u.get('kind')); if (/^\d{4}-\d\d-\d\d$/.test(u.get('from') || '')) add('l.day >= ?', u.get('from')); if (/^\d{4}-\d\d-\d\d$/.test(u.get('to') || '')) add('l.day <= ?', u.get('to'));
  const W = w.length ? 'WHERE ' + w.join(' AND ') : '', { size, off } = page(u); return { total: (await one(db, `SELECT COUNT(*) n FROM lamp_log l ${JOIN} ${W}`, ...b)).n, list: await all(db, `SELECT l.user_id uid, u.id, ${WHO}, l.hall, l.day, l.kind, l.at FROM lamp_log l ${JOIN} ${W} ORDER BY l.at DESC, l.day DESC LIMIT ? OFFSET ?`, ...b, size, off) };
}
// 同一個人走不到的打卡：以前伺服器沒有核對位置時留下來的
export const odd = async db => oddOnes(await all(db, `SELECT l.user_id uid, u.id, ${WHO}, l.hall, l.day, l.kind, l.at FROM lamp_log l ${JOIN} WHERE l.kind = 'visit'`));
export async function allReviews(db, u) {
  const W = { reported: 'WHERE EXISTS (SELECT 1 FROM lamp_report q WHERE q.review = l.id)', hidden: 'WHERE l.hidden > 0', photo: "WHERE l.photos <> ''", low: 'WHERE l.stars <= 2' }[u.get('only')] || '', { size, off } = page(u);
  return { total: (await one(db, `SELECT COUNT(*) n FROM lamp_review l ${W}`)).n, list: (await all(db, `SELECT l.id, l.hall, l.stars, l.text, l.tags, l.photos, l.hidden, l.day, ${WHO}, (SELECT COUNT(*) FROM lamp_report q WHERE q.review = l.id) reports FROM lamp_review l ${JOIN} ${W} ORDER BY reports DESC, l.at DESC LIMIT ? OFFSET ?`, size, off)).map(r => ({ ...r, tags: r.tags ? r.tags.split(',') : [], photos: r.photos ? r.photos.split(',') : [] })) };
}
export const dropRecord = (db, b) => db.prepare('DELETE FROM lamp_log WHERE user_id = ? AND hall = ? AND day = ?').bind(String(b.uid || ''), String(b.hall || ''), String(b.day || '')).run();
