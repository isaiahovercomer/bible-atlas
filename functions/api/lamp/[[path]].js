// 看見金燈臺
// GET  /api/lamp/state?range=all|month|week → { halls: { 編號: { v, p, n, xp, lamps } } }（公開，只有合計，沒有個人資料）
// GET  /api/lamp/me                         → 自己的護照（需登入）
// POST /api/lamp/log { hall, kind }         → 記一次打卡 visit 或禱告 pray（需登入；每人每會所每天一次，禱告可以升成打卡）
import { SESSION_COOKIE, clearCookie, isSecureRequest, jsonResponse, resolveActiveUser } from '../_lib/auth.js';
import { HALL_IDS } from '../_lib/halls.js';
import { RULE, ensure, hallStats, hallXp, lampsOf, personLog, since, today } from '../_lib/lamp.js';

const dress = s => { const xp = hallXp(s); return { ...s, xp, lamps: lampsOf(xp) }; };

export async function onRequest({ request, env, params }) {
  const db = env.DB, path = [].concat(params.path || []).join('/'), method = request.method.toUpperCase(), url = new URL(request.url);
  if (!db) return jsonResponse({ error: 'no_db' }, 503);
  await ensure(db);
  if (path === 'state' && method === 'GET') {
    const range = ['week', 'month'].includes(url.searchParams.get('range')) ? url.searchParams.get('range') : 'all', stats = await hallStats(db, since(range)), halls = {};
    for (const k in stats) if (HALL_IDS.has(k)) halls[k] = dress(stats[k]);
    return jsonResponse({ range, day: today(), halls }, 200, { 'Cache-Control': 'public, max-age=20' });
  }
  if (path !== 'me' && path !== 'log') return jsonResponse({ error: 'not_found' }, 404);
  if (method !== (path === 'me' ? 'GET' : 'POST')) return jsonResponse({ error: 'method_not_allowed' }, 405);
  const auth = await resolveActiveUser(request, env);
  if (auth.status === 'revoked') return jsonResponse({ error: 'account_revoked' }, 403, { 'Set-Cookie': clearCookie(SESSION_COOKIE, { secure: isSecureRequest(request) }) });
  if (auth.status !== 'active') return jsonResponse({ error: 'unauthorized' }, 401);
  const id = auth.user.id, name = auth.user.display_name || '';
  if (path === 'me') return jsonResponse({ name, ...await personLog(db, id) });

  const origin = request.headers.get('origin'); if (origin && origin !== url.origin) return jsonResponse({ error: 'bad_origin' }, 403);
  let body = null; try { body = JSON.parse((await request.text()).slice(0, 500)); } catch { /* 下面會擋 */ }
  const hall = body && body.hall, kind = body && body.kind;
  if (!HALL_IDS.has(hall) || !['visit', 'pray'].includes(kind)) return jsonResponse({ error: 'bad_request' }, 400);
  const before = await personLog(db, id), had = before.halls[hall] && before.halls[hall].today;
  if (had === 'visit' || had === kind) return jsonResponse({ error: 'already_today', kind: had, me: { name, ...before } }, 409);
  if (kind === 'pray' && before.prayedToday >= RULE.prayDay) return jsonResponse({ error: 'pray_limit', limit: RULE.prayDay }, 429);
  await db.prepare("INSERT INTO lamp_log (user_id, hall, day, kind, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, hall, day) DO UPDATE SET kind = 'visit', at = excluded.at WHERE excluded.kind = 'visit'").bind(id, hall, today(), kind, new Date().toISOString()).run();
  const me = await personLog(db, id), s = await db.prepare("SELECT SUM(kind = 'visit') v, SUM(kind = 'pray') p, COUNT(DISTINCT user_id) n FROM lamp_log WHERE hall = ?").bind(hall).first();
  return jsonResponse({ ok: true, gain: me.xp - before.xp, up: me.level > before.level, me: { name, ...me }, hall: dress({ v: s.v, p: s.p, n: s.n }) });
}
