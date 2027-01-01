// 看見金燈臺
// GET  /api/lamp/state?range=all|month|week → { halls: { 編號: { v, p, n, xp, lamps } } }（公開，只有合計，沒有個人資料）
// GET  /api/lamp/me                         → 自己的護照（需登入）
// GET  /api/lamp/people?range=               → 個人排行（只有願意上榜的人；登入時多給自己的名次）
// POST /api/lamp/name { nick, show }         → 上榜的名字、要不要上榜
// GET  /api/lamp/reviews?hall=               → 一個會所的評論；GET /api/lamp/photo/編號 → 照片
// POST /api/lamp/review { hall, stars, text, tags, photos, nick }、review/delete { id }、report { id }、review/restore { id }（系統代理）
// GET  /api/lamp/admin/overview|people|records|reviews；POST /api/lamp/admin/drop { uid, hall, day }、review/hide { id }（系統代理，頁面在 lamp/admin.html）
// GET  /api/lamp/reported                    → 被檢舉的評論（系統代理）
// POST /api/lamp/log { hall, kind }         → 記一次打卡 visit 或禱告 pray（需登入；每人每會所每天一次，禱告可以升成打卡）
// GET  /api/lamp/here|friends|friend/who?code=；POST here { on, hall, nick }、star { code }、friend/ask|answer|remove|hide|newcode、share { visits, minutes }、place { x, y }（需登入，見 _lib/lamp-friends.js）
// GET  /api/lamp/siege → 正在進攻的、各燈臺的狀況（公開）；siege/me → 我的油和體力；POST siege/oil { hall }、siege/duel { foe }、siege/score { foe, hits }；admin/siege（系統代理：GET 看、POST { off } 開關）
import { SESSION_COOKIE, clearCookie, isSecureRequest, jsonResponse, resolveActiveUser } from '../_lib/auth.js';
import { odd, allReviews, dropRecord, overview, pals as palList, persons, records } from '../_lib/lamp-admin.js';
import { HALL_IDS, hallId, hallActionAllowed } from '../_lib/halls.js';
import * as F from '../_lib/lamp-friends.js';
import { SIEGE, SIEGE_POSTS, act, adminField, afterLog, field, pause, giveOil, wallet, winsOf } from '../_lib/lamp-siege.js';
import { spin, spins } from '../_lib/lamp-loot.js';
import { checkSpot } from '../_lib/lamp-spot.js';
import { over, source } from '../_lib/gate.js';
import { HOW, readPoints, route } from '../_lib/lamp-route.js';
import { LIMIT, RULE, clean, dropReview, mark, ensure, hallStats, hallXp, isMine, lampsOf, people, personLog, reviews, saveReview, since, starStats, today } from '../_lib/lamp.js';

const dress = s => { const xp = hallXp(s); return { ...s, xp, lamps: lampsOf(xp) }; };

export async function onRequest({ request, env, params, waitUntil }) {
  const db = env.DB, path = [].concat(params.path || []).join('/'), method = request.method.toUpperCase(), url = new URL(request.url);
  if (!db) return jsonResponse({ error: 'no_db' }, 503);
  if (path === 'route' && method === 'GET') {      // 飛行路線（公開）：?p=經度,緯度;經度,緯度&how=foot|car
    const P = readPoints(url.searchParams.get('p')), how = url.searchParams.get('how'); if (!P || !HOW[how]) return jsonResponse({ error: 'bad_request' }, 400);
    // 問過的路線先拿存好的，不算次數；新的：同一個來源一分鐘 20 次、一天 400 次（同一間會所的無線網路會算在一起），全站一天 5000 次，免得把人家的公開服務用壞
    const store = globalThis.caches && caches.default, key = new Request(`${url.origin}/api/lamp/route?how=${how}&p=${P.map(p => p.join()).join(';')}`), had = store && await store.match(key); if (had) return had;
    const who = await source(request, env), wait = await over(db, who, [['way1', 60, 20], ['way2', 86400, 400]]) || await over(db, 'all', [['way3', 86400, 5000]]); if (wait) return jsonResponse({ error: 'too_many', wait }, 429, { 'Retry-After': String(wait) });
    const r = await route(P, how), out = jsonResponse(r, r.error ? r.error === 'no_route' ? 404 : 503 : 200, r.error ? {} : { 'Cache-Control': 'public, max-age=86400' });
    if (store && !r.error) { const put = store.put(key, out.clone()); if (waitUntil) waitUntil(put); else await put; } return out;
  }
  await ensure(db);
  if (path === 'state' && method === 'GET') {
    const range = ['week', 'month'].includes(url.searchParams.get('range')) ? url.searchParams.get('range') : 'all', stats = await hallStats(db, since(range)), halls = {};
    for (const k in stats) if (HALL_IDS.has(k)) halls[k] = dress(stats[k]);
    return jsonResponse({ range, day: today(), halls, stars: await starStats(db) }, 200, { 'Cache-Control': 'public, max-age=20' });
  }
  if (path === 'siege' && method === 'GET') return jsonResponse(await field(db), 200, { 'Cache-Control': 'public, max-age=15' });
  if (path.startsWith('photo/') && method === 'GET') {
    const p = await db.prepare('SELECT f.type, f.data, r.hidden FROM lamp_photo f JOIN lamp_review r ON r.id = f.review WHERE f.id = ?').bind(path.slice(6)).first(); if (!p) return jsonResponse({ error: 'not_found' }, 404);
    if (p.hidden) { const a = await resolveActiveUser(request, env); if (!a.isAdmin) return jsonResponse({ error: 'not_found' }, 404); }
    return new Response(Uint8Array.from(atob(p.data), c => c.charCodeAt(0)), { headers: { 'Content-Type': p.type, 'Cache-Control': p.hidden ? 'no-store' : 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'" } });
  }
  const GETS = ['siege/me', 'me', 'people', 'reviews', 'reported', 'admin/overview', 'admin/people', 'admin/pals', 'admin/records', 'admin/odd', 'admin/reviews'], POSTS = [...SIEGE_POSTS, 'spin', 'admin/drop', 'review/hide', 'log', 'name', 'review', 'review/delete', 'review/restore', 'report'];
  const pals = F.GETS.includes(path) || F.POSTS.includes(path);
  if (path === 'admin/siege') (method === 'POST' ? POSTS : GETS).push(path);
  if (!pals && !GETS.includes(path) && !POSTS.includes(path)) return jsonResponse({ error: 'not_found' }, 404);
  if (pals ? !(method === 'GET' ? F.GETS : method === 'POST' ? F.POSTS : []).includes(path) : method !== (GETS.includes(path) ? 'GET' : 'POST')) return jsonResponse({ error: 'method_not_allowed' }, 405);
  const auth = await resolveActiveUser(request, env);
  if (auth.status === 'revoked') return jsonResponse({ error: 'account_revoked' }, 403, { 'Set-Cookie': clearCookie(SESSION_COOKIE, { secure: isSecureRequest(request) }) });
  const me = auth.status === 'active' ? { id: auth.user.id, admin: auth.isAdmin } : null;
  if (path === 'people') await F.ensureFriends(db);
  if (path === 'people') return jsonResponse(await people(db, since(url.searchParams.get('range')), me && me.id));
  if (path === 'reviews') return hallId(url.searchParams.get('hall')) ? jsonResponse(await reviews(db, hallId(url.searchParams.get('hall')), me)) : jsonResponse({ error: 'bad_request' }, 400);
  if (!me) return jsonResponse({ error: 'unauthorized' }, 401);
  if (path.startsWith('admin/')) {
    if (!me.admin) return jsonResponse({ error: 'forbidden' }, 403); const u = url.searchParams;
    if (path === 'admin/siege' && method === 'GET') return jsonResponse(await adminField(db));
    if (path === 'admin/overview') await F.ensureFriends(db);
    if (path === 'admin/overview') return jsonResponse(await overview(db)); if (path === 'admin/pals') { await F.ensureFriends(db); return jsonResponse(await palList(db)); } if (path === 'admin/odd') return jsonResponse({ list: await odd(db) }); if (path === 'admin/people') return jsonResponse(await persons(db)); if (path === 'admin/records') return jsonResponse(await records(db, u)); if (path === 'admin/reviews') return jsonResponse(await allReviews(db, u));
  }
  const id = auth.user.id, name = auth.user.display_name || '';
  if (pals && method === 'GET') { const [c, d] = await F.social(db, id, path, method, null, url); return jsonResponse(d, c); }
  if (path === 'siege/me') return jsonResponse(await wallet(db, id));
  if (path === 'me') { await F.ensureFriends(db); const p = await db.prepare('SELECT nick, show FROM lamp_people WHERE user_id = ?').bind(id).first(); return jsonResponse({ name, nick: p && p.nick || '', show: Boolean(p && p.show), stars: await F.starsOf(db, id), wins: await winsOf(db, id), spins: await spins(db, id), ...await personLog(db, id, await winsOf(db, id)) }); }
  if (path === 'reported') return me.admin ? jsonResponse({ list: (await db.prepare('SELECT r.id, r.hall, r.stars, r.text, r.hidden, COUNT(q.user_id) reports FROM lamp_review r JOIN lamp_report q ON q.review = r.id GROUP BY r.id ORDER BY r.hidden DESC, reports DESC LIMIT 100').all()).results || [] }) : jsonResponse({ error: 'forbidden' }, 403);

  const origin = request.headers.get('origin'); if (origin && origin !== url.origin) return jsonResponse({ error: 'bad_origin' }, 403);
  const raw = await request.text(); if (raw.length > (path === 'review' ? LIMIT.photo * LIMIT.photos + 9000 : 1000)) return jsonResponse({ error: 'too_large' }, 413);
  let body = null; try { body = JSON.parse(raw); } catch { /* 下面會擋 */ } if (!body || typeof body !== 'object') return jsonResponse({ error: 'bad_request' }, 400);
  if (body.hall != null && path !== 'admin/drop') body.hall = hallId(String(body.hall));
  if (pals) { const [c, d] = await F.social(db, id, path, method, body, url); return jsonResponse(d, c); }
  if (SIEGE_POSTS.includes(path)) { const [c, d] = await act(db, id, path, body); return jsonResponse(d, c); }
  if (path === 'spin') { if (!HALL_IDS.has(body.hall)) return jsonResponse({ error: 'bad_request' }, 400); if (!hallActionAllowed(body.hall)) return jsonResponse({ error: 'hall_address_unverified' }, 400); const r = await spin(db, id, body.hall); if (!r) return jsonResponse({ error: 'no_visit_today' }, 409); const oil = r.fresh ? r.drop.items.filter(k => k === 'oil').length : 0; if (oil) { await wallet(db, id); await giveOil(db, id, oil); } return jsonResponse(r); }
  if (path === 'admin/siege') { await wallet(db, id); await pause(db, Boolean(body.off)); return jsonResponse(await adminField(db)); }
  if (path === 'admin/drop') { await dropRecord(db, body); return jsonResponse({ ok: true }); }
  if (path === 'name') { const nick = clean(body.nick, LIMIT.nick).replace(/\n/g, ' '), show = body.show ? 1 : 0; await db.prepare('INSERT INTO lamp_people (user_id, nick, show) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET nick = excluded.nick, show = excluded.show').bind(id, nick, show).run(); return jsonResponse({ ok: true, nick, show: Boolean(show) }); }
  if (path === 'review') { if (!HALL_IDS.has(body.hall)) return jsonResponse({ error: 'bad_request' }, 400); const r = await saveReview(db, id, body); return r.error ? jsonResponse(r, 400) : jsonResponse(await reviews(db, body.hall, me)); }
  if (path !== 'log') {
    const r = await db.prepare('SELECT * FROM lamp_review WHERE id = ?').bind(String(body.id || '')).first(); if (!r) return jsonResponse({ error: 'not_found' }, 404); const own = await isMine(db, id, r);
    if (path === 'report') { if (own) return jsonResponse({ error: 'own_review' }, 400); await db.prepare('INSERT OR IGNORE INTO lamp_report (review, user_id, at) VALUES (?, ?, ?)').bind(r.id, id, new Date().toISOString()).run(); const n = await db.prepare('SELECT COUNT(*) n FROM lamp_report WHERE review = ?').bind(r.id).first('n'); if (n >= LIMIT.reports) await db.prepare('UPDATE lamp_review SET hidden = 1 WHERE id = ? AND hidden = 0').bind(r.id).run(); }
    else if (path === 'review/delete') { if (!own && !me.admin) return jsonResponse({ error: 'forbidden' }, 403); await dropReview(db, r.id); }
    else if (path === 'review/hide') { if (!me.admin) return jsonResponse({ error: 'forbidden' }, 403); await db.prepare('UPDATE lamp_review SET hidden = 1 WHERE id = ?').bind(r.id).run(); }
    else { if (!me.admin) return jsonResponse({ error: 'forbidden' }, 403); await db.batch([db.prepare('UPDATE lamp_review SET hidden = 0 WHERE id = ?').bind(r.id), db.prepare('DELETE FROM lamp_report WHERE review = ?').bind(r.id)]); }
    return jsonResponse(await reviews(db, r.hall, me));
  }
  const hall = body && body.hall, kind = body && body.kind;
  if (!HALL_IDS.has(hall) || !['visit', 'pray'].includes(kind)) return jsonResponse({ error: 'bad_request' }, 400);
  if (!hallActionAllowed(hall)) return jsonResponse({ error: 'hall_address_unverified' }, 400);
  const won = await winsOf(db, id), before = await personLog(db, id, won), had = before.halls[hall] && before.halls[hall].today;
  if (had === 'visit' || had === kind) return jsonResponse({ error: 'already_today', kind: had, me: { name, ...before } }, 409);
  if (kind === 'pray' && before.prayedToday >= RULE.prayDay) return jsonResponse({ error: 'pray_limit', limit: RULE.prayDay }, 429);
  const spot = kind === 'visit' ? await checkSpot(db, id, hall, body.at) : {}; if (spot.error) return jsonResponse({ error: spot.error, from: spot.from, me: { name, ...before } }, 422);
  await mark(db, id, hall, kind, spot.at); const siege = await afterLog(db, id, hall, kind);
  const log = await personLog(db, id, await winsOf(db, id)), s = await db.prepare("SELECT SUM(kind = 'visit') v, SUM(kind = 'pray') p, COUNT(DISTINCT user_id) n FROM lamp_log WHERE hall = ?").bind(hall).first();
  return jsonResponse({ ok: true, siege, gain: log.xp - before.xp, up: log.level > before.level, me: { name, ...log }, hall: dress({ v: s.v, p: s.p, n: s.n }) });
}
