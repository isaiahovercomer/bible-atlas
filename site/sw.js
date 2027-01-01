/* 頁面、程式、資料都先給存下來的，打開不用等網路；背後再看主機有沒有新版，有就整批換好，告訴頁面（app.js 會出現「有新版本」）。
   一批裏的檔案一定同一版：不是一個一個換。每次發版仍要改 V。
   另有「離線包」（offline.js 下載到 ba-offline）：更新版本時不會被清掉，只補有變的檔案。設計見 docs/OFFLINE.md。 */
const V = 'ba-2.16.0', PACK = 'ba-offline';
const CORE = ['./', 'index.html', 'style.css', 'auth-admin.css', 'app.js', 'auth-admin.js', 'relief.js', 'globe.js', 'play.js', 'offline.js', 'boot.js', 'shot.js', 'bridge.js', 'scene-far.js', 'data/country.json', 'vendor/modern-screenshot.js', 'lives.html', 'lives.css', 'lives-page.css', 'lives.js', 'lives-page.js', 'data/lives.json', 'books.html', 'books.css', 'books.js', 'data/books.json', 'art.css', 'icons/cover-p.webp', 'fonts/fonts.css', 'vendor/leaflet.js', 'vendor/leaflet.css', 'vendor/maplibre-gl.js', 'vendor/maplibre-gl.css', 'data/core.json', 'data/places.json', 'data/p/polities.json', 'data/p/base.json', 'data/p/world.json', 'data/tours.json', 'data/chap.json', 'data/photos.json', 'data/names.json', 'icons/favicon.svg'];
const ROOT = new URL('./', self.location.href).pathname, RCV = /\/(rcv-(?:zh|en)\/\w+\/\d+\.json)$/;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(path => c.add(new Request(path, { cache: 'no-cache' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ba-') && k !== V && k !== PACK).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// 主機會把 arena.html 轉到 /arena；轉過址的回應不能拿來開頁面，所以重新包一次
const plain = r => !r || !r.redirected ? r : r.blob().then(b => new Response(b, { status: 200, headers: r.headers }));
const names = p => { const q = p === ROOT ? [ROOT, ROOT + 'index.html'] : [p]; if (/\.html$/.test(p)) q.push(p.slice(0, -5)); else if (!/\.\w+$/.test(p) && p !== ROOT) q.push(p + '.html'); return q; };
const kept = async (path, caches_ = [V, PACK]) => { for (const c of caches_) { const box = await caches.open(c); for (const n of names(path)) { const hit = await box.match(n, { ignoreSearch: true }); if (hit) return plain(hit); } } };
// 首頁的內容變了（每次發版頁尾的版本都會變），就把存下來的頁面和程式整批重拿，全部成功才一起換上
let renewing = null, looked = 0;
const SHELL = /(?:\/|\.html|\.js|\.css)$|\/[a-z-]+$/;
const renew = () => renewing || (Date.now() - looked < 60000 ? Promise.resolve() : (looked = Date.now(), renewing = (async () => {
  const box = await caches.open(V), old = await box.match(ROOT) || await box.match(ROOT + 'index.html'), now = await fetch(ROOT, { cache: 'no-cache' }); if (!now.ok || !old || await now.clone().text() === await old.text()) return;
  const keys = (await box.keys()).map(r => new URL(r.url).pathname).filter(p => SHELL.test(p) && !/\/(?:vendor|data)\//.test(p)), got = await Promise.all(keys.map(async p => { const r = p === ROOT ? now : await fetch(p, { cache: 'no-cache' }); if (!r.ok) throw new Error(p); return [p, await plain(r)]; }));
  await Promise.all(got.map(([p, r]) => box.put(p, r))); for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage('fresh');
})().catch(() => {}).finally(() => { renewing = null; })));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const ch = RCV.exec(url.pathname);
  if (ch && (url.origin !== location.origin)) {                                 // 恢復本的經文在別的網站：連得上就用，連不上用存下來的
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(V).then(c => c.put('_' + ch[1], k))); } return r; }).catch(async () => (await kept(ROOT + '_' + ch[1])) || Response.error())); return;
  }
  if (url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const stable = /\/(?:vendor|icons|people|fonts\/s|dem)\//.test(url.pathname);
  const data = /\/data\/(?:p\/)?[^/]+\.json$/.test(url.pathname);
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
    e.respondWith(kept(url.pathname, [V]).then(hit => hit || update(true).catch(() => kept(url.pathname).then(old => old || (e.request.mode === 'navigate' ? kept(ROOT) : null) || Response.error()))));
    if (e.request.mode === 'navigate') e.waitUntil(renew());
  }
});
