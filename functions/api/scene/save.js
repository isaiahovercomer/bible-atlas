// Bible Timemap (聖經史地時間軸) — 「走進現場」的遊戲記錄：讀取與合併儲存（需登入）
// GET  /api/scene/save            → { save }
// PUT  /api/scene/save { save }   → { save }（與帳號上原有的記錄合併，只增不減）
import { SESSION_COOKIE, clearCookie, isSecureRequest, jsonResponse, mergeSceneSave, resolveActiveUser } from '../_lib/auth.js';

const parse = s => { try { return JSON.parse(s || '{}'); } catch { return {}; } };

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'PUT') return jsonResponse({ error: 'method_not_allowed' }, 405, { Allow: 'GET, PUT' });
  const auth = await resolveActiveUser(request, env);
  if (auth.status === 'revoked') return jsonResponse({ error: 'account_revoked', revoked: true }, 403, { 'Set-Cookie': clearCookie(SESSION_COOKIE, { secure: isSecureRequest(request) }) });
  if (auth.status !== 'active') return jsonResponse({ error: 'unauthorized' }, 401);
  const stored = mergeSceneSave(parse(auth.user.scene_save), null);
  if (method === 'GET') return jsonResponse({ save: stored });
  const text = await request.text();
  if (text.length > 65536) return jsonResponse({ error: 'too_large' }, 413);
  const body = parse(text);
  const save = mergeSceneSave(stored, body && body.save);
  await env.DB.prepare('UPDATE users SET scene_save = ? WHERE id = ?').bind(JSON.stringify(save), auth.user.id).run();
  return jsonResponse({ save });
}
