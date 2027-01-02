// 頁面、程式、圖都先給存下來的，打開不必等網路；背後再看頁面有沒有變（每次發版頁尾版本都會變），有就整批換好，告訴頁面有新版
const key='lampstand-227',files=['./','./index.html','./relief/5/26/13.webp','./relief/5/26/14.webp','./relief/6/53/27.webp','./relief/6/53/28.webp','./game.js','./social.js','./reviews.js','./catalog.js','./cruise.js','./friends.js','./qr.js','./route.js','./siege.js','./foe-small.webp','./foe-mid.webp','./foe-big.webp','./foe-shadow.webp','./loot.js','./steady.js','./pack.js','./near.js','./dem.js','./scene3d.min.js','./halls.js','./gl.js','./gl.css','./13683.pbf','./13684.pbf','./192.png','./512.png','./lamp.png','./manifest.webmanifest','./earth/0/0/0.webp'];
const still=/\.(pbf|png|webp)$|\/gl\.(js|css)$/,root=new URL('./',self.location.href).pathname;
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lampstand-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
let looked=0;
async function renew(){if(Date.now()-looked<60000)return;looked=Date.now();try{const c=await caches.open(key),old=await c.match(root),now=await fetch(root,{cache:'no-cache'});if(!now.ok||now.redirected||!old||await now.clone().text()===await old.text())return;
const ps=(await c.keys()).map(r=>new URL(r.url).pathname).filter(p=>p!==root&&!still.test(p)),got=await Promise.all(ps.map(async p=>{const r=await fetch(p,{cache:'no-cache'});if(!r.ok)throw 0;return[p,r]}));
await Promise.all([c.put(root,now),...got.map(([p,r])=>c.put(p,r))]);for(const w of await clients.matchAll({type:'window'}))w.postMessage('fresh')}catch(e){}}
// 街道和地形的圖磚：看過的就存起來（地形的來源沒有讓瀏覽器存，不存每次都要重抓）；預先下載的在 seen-pack
const TILE=/^https:\/\/(?:tiles\.openfreemap\.org\/planet\/[^/]+|s3\.amazonaws\.com\/elevation-tiles-prod\/terrarium)\/(\d+\/\d+\/\d+)\.(pbf|png)$/,CAP=1500;
async function tile(e,k){const p=await caches.open('seen-pack'),t=await caches.open('seen-tiles'),hit=await p.match(k)||await t.match(k);if(hit)return hit;const n=await fetch(e.request);if(n.status===200)e.waitUntil(t.put(k,n.clone()).then(async()=>{if(Math.random()>.02)return;const a=await t.keys();if(a.length>CAP)await Promise.all(a.slice(0,a.length-CAP+200).map(x=>t.delete(x)))}).catch(()=>{}));return n}
self.onfetch=e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;const g=TILE.exec(r.url);if(g){e.respondWith(tile(e,'/lamp/_t/'+(g[2]==='pbf'?'ofm/':'dem/')+g[1]));return}
if(u.origin===location.origin&&u.pathname.startsWith('/lampstand/')&&/\.webp$/.test(u.pathname)){e.respondWith(caches.open('seen-pack').then(c=>c.match(r)).then(h=>h||fetch(r)));return}
if(!r.url.startsWith(self.registration.scope)||u.pathname.endsWith('/pack.json'))return;
if(u.pathname.startsWith(root+'admin'))return;
e.respondWith((async()=>{const c=await caches.open(key),hit=await c.match(u.pathname===root+'index.html'?root:r,{ignoreSearch:true});if(hit)return hit;if(still.test(u.pathname)){const k=await (await caches.open('seen-pack')).match(u.pathname);if(k)return k}const n=await fetch(r);if(n.ok&&n.status===200&&!n.redirected&&(still.test(u.pathname)||/\.(js|css)$/.test(u.pathname)))e.waitUntil(c.put(u.pathname,n.clone()));return n})());
if(r.mode==='navigate')e.waitUntil(renew())}
