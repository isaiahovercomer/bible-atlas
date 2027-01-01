// 網頁和程式先拿新的，斷線時用存下來的；地圖引擎和圖磚不常變，先用存下來的
const key='lampstand-38',files=['./','./index.html','./relief/5/26/13.webp','./relief/5/26/14.webp','./relief/6/53/27.webp','./relief/6/53/28.webp','./game.js','./social.js','./reviews.js','./catalog.js','./cruise.js','./friends.js','./qr.js','./route.js','./siege.js','./foe-small.webp','./foe-mid.webp','./foe-big.webp','./foe-shadow.webp','./loot.js','./steady.js','./scene3d.min.js','./halls.js','./gl.js','./gl.css','./13683.pbf','./13684.pbf','./192.png','./512.png','./lamp.png','./manifest.webmanifest','./earth/0/0/0.webp'],still=/\.(pbf|png|webp)$|\/gl\.(js|css)$/;
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lampstand-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
const old=()=>caches.open(key).then(c=>c.match(r,{ignoreSearch:true}));
e.respondWith(still.test(new URL(r.url).pathname)?old().then(h=>h||fetch(r)):fetch(r).catch(async()=>(await old())||Response.error()))}
