const pack='seen-pack',run='seen-run',key='hallviewer-v219',files=['./hall-ui.js','./13683.pbf','./13684.pbf','./relief.png','./gl.js','./gl.css','./halls.js','./192.png','./512.png','./manifest.webmanifest'];
// 這裏只存外框；不要把模型加進來：一打開就全部下載，會和正在看的那一座搶網路。想先存的人用地圖上的「預先下載」（scripts/lamp/pack.mjs 產生清單）
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hallviewer-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request;if(r.method!=='GET'||(!r.url.startsWith(self.registration.scope)&&!['three.module.min.js','three.core.min.js'].some(f=>r.url===new URL('../vendor/three/'+f,self.registration.scope).href)))return;
e.respondWith(caches.open(key).then(async c=>{
 const u=new URL(r.url);
 if(r.mode==='navigate'){
 try{const res=await fetch(r);if(res.ok&&!res.redirected)await c.put(r,res.clone());return res}
 catch{const p=u.pathname.replace(/index.html$/,'');return await c.match(r)||await (await caches.open(pack)).match(p.replace(/\.html$/,''))||await c.match(p.endsWith('/')?p:p.replace(/(\.html)?$/,'.html'))||Response.error()}
 }
 if(/\/(models18|viewer20|overlay18|game18|loot|halls|atlas18|hall-ui|hall-film|controls20)\.js$/.test(u.pathname)||u.pathname.endsWith('/preview-jungong.webp')){
  try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){await c.put(r,res.clone());return res}return await c.match(r)||res}
  catch{return await c.match(r)||await (await caches.open(pack)).match(r)||Response.error()}
 }
 // 先給存好的，背後再看有沒有改過（沒改只問一聲，不重抓），下次就是新的
 const fresh=b=>e.waitUntil(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok&&!n.redirected)return b.put(r,n)}).catch(()=>{})),hit=await c.match(r);if(hit)return hit;const P=await caches.open(pack),had=await P.match(r);if(had){if(!u.pathname.includes('/vendor/'))fresh(P);return had}
 // 有版本號的（?v=）和 three.js 內容不會變：看過的存在 seen-run，改版也留着，最多三百個
 const fixed=/[?&]v=/.test(u.search)||u.pathname.includes('/vendor/three/'),keep=fixed?await caches.open(run):c,old=fixed&&await keep.match(r);if(old){if(!u.pathname.includes('/vendor/'))fresh(keep);return old}
 const res=await fetch(r);if(res.ok&&!res.redirected&&(fixed||u.pathname.endsWith('.webp')))e.waitUntil(keep.put(r,res.clone()).then(async()=>{if(!fixed)return;const k=await keep.keys();if(k.length>300)await Promise.all(k.slice(0,k.length-260).map(x=>keep.delete(x)))}).catch(()=>{}));return res
}))}