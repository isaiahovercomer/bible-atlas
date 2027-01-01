const key='hallviewer-v43',files=['./13683.pbf','./13684.pbf','./relief.png','./gl.js','./gl.css','./halls.js','./192.png','./512.png','./manifest.webmanifest'];
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files).then(()=>Promise.allSettled(['./fuxing-audit.js?v=1','./fuxing-audit-view.js?v=1','./preview-fx.webp?v=1','./gancheng-audit.js?v=1','./gancheng-audit-view.js?v=1','./hall-gancheng.html','./preview-gancheng.webp?v=2','./lequn-audit.js?v=1','./lequn-audit-view.js?v=1','./hall-lequn.html','./preview-lequn.webp?v=2','./zhongxing-audit.js?v=1','./zhongxing-audit-view.js?v=1','./hall-zhongxing.html','./preview-zhongxing.webp?v=2','./taipei-one.js?v=1','./taipei-one-view.js?v=1','./hall-taipei-one.html','./preview-taipei-one.webp?v=1','./yonghe-audit.js?v=1','./yonghe-audit-view.js?v=1','./hall-yonghe.html','./preview-yonghe.webp?v=2','./zhongyi.js?v=1','./zhongyi-view.js?v=1','./preview-zy.webp?v=1','./xinji.js?v=1','./xinji-view.js?v=1','./preview-xj.webp?v=1','./taipei-three.js?v=1','./taipei-three-view.js?v=1','./preview-tp.webp?v=1','./donghai.js?v=31','./donghai-view.js?v=31','./hall-donghai.html','./preview-donghai.webp?v=31','./viewer20.js?v=30','./atlas18.js?v=35','./overlay18.js?v=30','./viewer20.js?v=24','./models18.js?v=40','./atlas18.js?v=24','./atlas18.js','./models18.js','./controls20.js','./viewer20.js','./city20.js','./nantou20.js','./overlay18.js','./gallery.html','./hall.html','./models.js','./overlay.js','./viewer.js','./zy.html','./xj.html','./kai0.png','./kai1.png','./fx.html','./tp.html','./city.js','./nantou.js','./nantou.html','../vendor/three/three.module.min.js','../vendor/three/three.core.min.js'].map(f=>c.add(f)))).then(()=>self.skipWaiting())));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hallviewer-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request;if(r.method!=='GET'||(!r.url.startsWith(self.registration.scope)&&!['three.module.min.js','three.core.min.js'].some(f=>r.url===new URL('../vendor/three/'+f,self.registration.scope).href)))return;
e.respondWith(caches.open(key).then(async c=>{
 const u=new URL(r.url);
 if(r.mode==='navigate'){
 try{const res=await fetch(r);if(res.ok&&!res.redirected)await c.put(r,res.clone());return res}
 catch{const p=u.pathname.replace(/index.html$/,'');return await c.match(r)||await c.match(p.endsWith('/')?p:p.replace(/(\.html)?$/,'.html'))||Response.error()}
 }
 if(/\/(models18|viewer20|overlay18|game18|loot|halls|atlas18)\.js$/.test(u.pathname)||u.pathname.endsWith('/preview-jungong.webp')){
  try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){await c.put(r,res.clone());return res}return await c.match(r)||res}
  catch{return await c.match(r)||Response.error()}
 }
 const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&!res.redirected&&u.pathname.endsWith('.webp'))await c.put(r,res.clone());return res
}))}