/* 聖經史地時間軸 service worker：線上時一律拿最新版（網路優先），離線時才用快取。 */
const V = 'ba-1.3.0';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'relief.js', 'globe.js', 'play.js', 'vendor/leaflet.js', 'vendor/leaflet.css', 'data/core.json', 'data/places.json', 'data/polities.json', 'data/base.json', 'data/world.json', 'data/tours.json', 'data/chap.json', 'data/photos.json', 'data/names.json', 'icons/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const stable = url.pathname.includes('/vendor/') || url.pathname.includes('/icons/');
  const put = r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; };
  if (stable) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(put)));
  else e.respondWith(fetch(e.request).then(put).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
