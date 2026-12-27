/* 靜態資料先用快取並在背景更新；頁面與程式優先取得最新版。 */
const V = 'ba-2.2.0';
const CORE = ['./', 'index.html', 'style.css', 'auth-admin.css', 'app.js', 'auth-admin.js', 'relief.js', 'globe.js', 'play.js', 'vendor/leaflet.js', 'vendor/leaflet.css', 'data/core.json', 'data/places.json', 'data/polities.json', 'data/base.json', 'data/world.json', 'data/tours.json', 'data/chap.json', 'data/photos.json', 'data/names.json', 'icons/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(path => c.add(path).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ba-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const stable = url.pathname.includes('/vendor/') || url.pathname.includes('/icons/') || url.pathname.includes('/people/');
  const data = /\/data\/[^/]+\.json$/.test(url.pathname);
  const update = async (reload = false) => {
    const response = await fetch(e.request, reload ? { cache: 'reload' } : undefined);
    if (response.ok) await (await caches.open(V)).put(e.request, response.clone());
    return response;
  };
  if (data) {
    const cached = caches.open(V).then(c => c.match(e.request));
    const refreshed = update().catch(() => undefined);
    e.waitUntil(refreshed);
    e.respondWith(cached.then(hit => hit || refreshed.then(response => response || Response.error())));
  } else if (stable) {
    e.respondWith(caches.open(V).then(c => c.match(e.request)).then(hit => hit || update()));
  } else {
    e.respondWith(update(true).catch(() => caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  }
});
