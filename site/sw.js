/* 靜態資料先用快取並在背景更新；頁面與程式優先取得最新版。
   另有「離線包」（offline.js 下載到 ba-offline）：更新版本時不會被清掉，只補有變的檔案。設計見 docs/OFFLINE.md。 */
const V = 'ba-2.12.0', PACK = 'ba-offline';
const CORE = ['./', 'index.html', 'style.css', 'auth-admin.css', 'app.js', 'auth-admin.js', 'relief.js', 'globe.js', 'play.js', 'offline.js', 'boot.js', 'shot.js', 'bridge.js', 'scene-far.js', 'data/country.json', 'vendor/modern-screenshot.js', 'lives.html', 'lives.css', 'lives-page.css', 'lives.js', 'lives-page.js', 'data/lives.json', 'books.html', 'books.css', 'books.js', 'data/books.json', 'art.css', 'icons/cover-p.webp', 'fonts/scene-kai.woff2', 'fonts/scene-ming.woff2', 'vendor/leaflet.js', 'vendor/leaflet.css', 'vendor/maplibre-gl.js', 'vendor/maplibre-gl.css', 'data/core.json', 'data/places.json', 'data/polities.json', 'data/base.json', 'data/world.json', 'data/tours.json', 'data/chap.json', 'data/photos.json', 'data/names.json', 'icons/favicon.svg'];
const ROOT = new URL('./', self.location.href).pathname, RCV = /\/(rcv-(?:zh|en)\/\w+\/\d+\.json)$/;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(path => c.add(path).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ba-') && k !== V && k !== PACK).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// 主機會把 arena.html 轉到 /arena；轉過址的回應不能拿來開頁面，所以重新包一次
const plain = r => !r || !r.redirected ? r : r.blob().then(b => new Response(b, { status: 200, headers: r.headers }));
const names = p => { const q = p === ROOT ? [ROOT, ROOT + 'index.html'] : [p]; if (/\.html$/.test(p)) q.push(p.slice(0, -5)); else if (!/\.\w+$/.test(p) && p !== ROOT) q.push(p + '.html'); return q; };
const kept = async (path, caches_ = [V, PACK]) => { for (const c of caches_) { const box = await caches.open(c); for (const n of names(path)) { const hit = await box.match(n, { ignoreSearch: true }); if (hit) return plain(hit); } } };
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const ch = RCV.exec(url.pathname);
  if (ch && (url.origin !== location.origin)) {                                 // 恢復本的經文在別的網站：連得上就用，連不上用存下來的
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(V).then(c => c.put('_' + ch[1], k))); } return r; }).catch(async () => (await kept(ROOT + '_' + ch[1])) || Response.error())); return;
  }
  if (url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const stable = url.pathname.includes('/vendor/') || url.pathname.includes('/icons/') || url.pathname.includes('/people/') || url.pathname.includes('/fonts/');
  const data = /\/data\/[^/]+\.json$/.test(url.pathname);
  const update = async (reload = false) => {
    const response = await fetch(e.request, reload ? { cache: 'reload' } : undefined);
    if (response.ok && response.status === 200) await (await caches.open(V)).put(url.pathname, await plain(response.clone()));
    return response;
  };
  if (data) {
    const refreshed = update().catch(() => undefined);
    e.waitUntil(refreshed);
    e.respondWith(kept(url.pathname).then(hit => hit || refreshed.then(response => response || Response.error())));
  } else if (stable) {
    e.respondWith(kept(url.pathname, [PACK, V]).then(hit => hit || update()));
  } else {
    e.respondWith(update(true).catch(() => kept(url.pathname).then(hit => hit || (e.request.mode === 'navigate' ? kept(ROOT) : null) || Response.error())));
  }
});
