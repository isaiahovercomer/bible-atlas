// 頁面、程式、圖都先給存下來的，打開不必等網路；背後再看頁面有沒有變（每次發版頁尾版本都會變），有就整批換好，告訴頁面有新版
const key='lampstand-219',files=['./','./index.html','./relief/5/26/13.webp','./relief/5/26/14.webp','./relief/6/53/27.webp','./relief/6/53/28.webp','./game.js','./social.js','./reviews.js','./catalog.js','./cruise.js','./friends.js','./qr.js','./route.js','./siege.js','./foe-small.webp','./foe-mid.webp','./foe-big.webp','./foe-shadow.webp','./loot.js','./steady.js','./scene3d.min.js','./halls.js','./gl.js','./gl.css','./13683.pbf','./13684.pbf','./192.png','./512.png','./lamp.png','./manifest.webmanifest','./earth/0/0/0.webp'];
const still=/\.(pbf|png|webp)$|\/gl\.(js|css)$/,root=new URL('./',self.location.href).pathname;
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lampstand-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
let looked=0;
async function renew(){if(Date.now()-looked<60000)return;looked=Date.now();try{const c=await caches.open(key),old=await c.match(root),now=await fetch(root,{cache:'no-cache'});if(!now.ok||now.redirected||!old||await now.clone().text()===await old.text())return;
const ps=(await c.keys()).map(r=>new URL(r.url).pathname).filter(p=>p!==root&&!still.test(p)),got=await Promise.all(ps.map(async p=>{const r=await fetch(p,{cache:'no-cache'});if(!r.ok)throw 0;return[p,r]}));
await Promise.all([c.put(root,now),...got.map(([p,r])=>c.put(p,r))]);for(const w of await clients.matchAll({type:'window'}))w.postMessage('fresh')}catch(e){}}
self.onfetch=e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(u.pathname.startsWith(root+'admin'))return;
e.respondWith((async()=>{const c=await caches.open(key),hit=await c.match(u.pathname===root+'index.html'?root:r,{ignoreSearch:true});if(hit)return hit;const n=await fetch(r);if(n.ok&&n.status===200&&!n.redirected&&(still.test(u.pathname)||/\.(js|css)$/.test(u.pathname)))e.waitUntil(c.put(u.pathname,n.clone()));return n})());
if(r.mode==='navigate')e.waitUntil(renew())}
