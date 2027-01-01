// 所有 /api/ 的共同關卡：
// 1. 會改資料的請求（不是 GET、HEAD）一定要從自己的網頁來，別的網站不能借用登入的身分（CSRF）
// 2. 太大的內容不收；3. 程式出錯只回「出錯了」，不把內部訊息給外面；4. 每個回應都加上安全標頭，沒說可以存的一律不存
const MAX = 2_400_000, SAFE = new Set(['GET', 'HEAD', 'OPTIONS']);
const say = (error, status) => new Response(JSON.stringify({ error }), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export function blocked(request) {
  if (SAFE.has(request.method.toUpperCase())) return null;
  const here = new URL(request.url).origin, origin = request.headers.get('origin'), site = request.headers.get('sec-fetch-site');
  if (origin ? origin !== here : site && site !== 'same-origin' && site !== 'none') return say('bad_origin', 403);
  if (Number(request.headers.get('content-length') || 0) > MAX) return say('too_large', 413);
  return null;
}

export async function onRequest(context) {
  let r = blocked(context.request);
  if (!r) try { r = await context.next(); } catch (e) { console.error('api', new URL(context.request.url).pathname, e && e.stack || e); r = say('server_error', 500); }
  const h = new Headers(r.headers); h.set('X-Content-Type-Options', 'nosniff'); h.set('X-Frame-Options', 'DENY'); h.set('Referrer-Policy', 'no-referrer'); h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (!h.has('Content-Security-Policy')) h.set('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'"); if (!h.has('Cache-Control')) h.set('Cache-Control', 'no-store');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}
