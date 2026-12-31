function streets(){
 const lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/16384)))/rad,lon=x=>x*360/16384-180;
 m.addSource('taichung',{type:'vector',tiles:[new URL('./',location.href).href+'{x}.pbf'],minzoom:14,maxzoom:14,bounds:[lon(13683.001),lat(7059.999),lon(13684.999),lat(7059.001)],attribution:'© OpenStreetMap contributors · OpenFreeMap · OpenMapTiles'});
 m.addLayer({id:'streets',type:'line',source:'taichung','source-layer':'transportation',minzoom:14,layout:{visibility:navigator.onLine&&!m.getSource('ofm').tiles[0].includes('/none/')?'none':'visible'},paint:{'line-color':'#92bfc2','line-opacity':.78,'line-width':['interpolate',['linear'],['zoom'],14,1,18,9]}});
 m.addLayer({id:'houses',type:'fill-extrusion',source:'taichung','source-layer':'building',minzoom:14,paint:{'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],6],0,'#335364',24,'#638394',80,'#accacc'],'fill-extrusion-opacity':.94}});
}
function lampLine(z){
 const c=pen,angle=m.getBearing()*rad,tilt=Math.max(.55,m.getPitch()*rad),cos=Math.cos,sin=Math.sin;
 const point=(x,y,h)=>[(x*cos(angle)+y*sin(angle)),(y*cos(angle)-x*sin(angle))*cos(tilt)-h*sin(tilt)];
 c.save();let size=Math.min(1.3,.7+.16*(z-15));c.scale(size,size);
 function disk(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 let brass=c.createLinearGradient(-50,0,50,0);['#bc7622','#fff3aa','#d49333','#fffacd','#a86214'].forEach((a,i)=>brass.addColorStop(i/4,a));
 disk(0,0,23,9,'#17222baa');disk(0,-3,20,7,brass);disk(0,-8,14,5,brass);
 function pipe(path,width){c.beginPath();for(let p of path)c.lineTo(...p);c.lineCap='round';c.lineJoin='round';c.lineWidth=width+2;c.strokeStyle='#77441d';c.stroke();c.lineWidth=width;c.strokeStyle=brass;c.stroke();c.translate(-.7,-.6);c.strokeStyle='#ffef9f';c.lineWidth=1;c.stroke();c.translate(.7,.6)}
 pipe([point(0,0,8),point(0,0,102)],7);
 for(let side of [-1,1])for(let j=1;j<=3;j++){let r=j*16;pipe(Array.from({length:20},(_,i)=>point(side*r*sin(i*Math.PI/38),0,94-r*cos(i*Math.PI/38))).concat([point(side*r,0,102)]),4)}
 for(let j=-3;j<=3;j++){let [x,y]=point(j*16,0,102);disk(x,y,6,3,brass);c.shadowColor='#ffb12a';c.shadowBlur=16;disk(x,y-7,3.6,6,'#ffbc40');disk(x,y-6,1.9,4,'#fffdd4');c.shadowBlur=0}
 c.restore()
}
let gold=null,city=null,sceneAsk=0;
// 立體的燈臺和街景（scene3d.min.js）：靠近才載入；載不到或不支援時，用原來的線條燈臺和方塊房子
function scene3d(){
 if(sceneAsk||!ready||m.getZoom()<13)return;sceneAsk=1;const low=matchMedia('(pointer:coarse)').matches,s=document.createElement('script');s.src='./scene3d.min.js';
 s.onload=()=>{try{gold=LAMP3D.makeSprite({hi:!low})}catch(e){gold=null}
  try{city=LAMP3D.makeCity({map:m,halls,models:MODEL,visited:id=>Social.S.on?Math.max(Social.glow(id),visits[id]?.3:0):visits[id]?1:0,low,local:{'13683/7059':'./13683.pbf','13684/7059':'./13684.pbf'}});m.addLayer(city.layer)}catch(e){console.warn(e);city=null}m.triggerRepaint()};
 s.onerror=()=>{sceneAsk=0};document.head.append(s)
}
function lamp3d(z,n=7){
 const unit=Math.min(1.9,.7+.16*(z-15)+Math.max(0,z-16.5)*.45);
 if(!gold||!gold.draw(pen,m.getBearing()*rad,Math.min(1.35,Math.max(.55,m.getPitch()*rad)),unit,n))lampLine(z);
}
const key='lampstand.tw.visits',fog=$('fog'),pen=fog.getContext('2d');
let visits={},only=false,watch=null,timeout,first=null,last=null;
try{visits=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
for(const k in visits)if(OLD_HALL[k]){visits[OLD_HALL[k]]||=visits[k];delete visits[k]}
function distance(a,b){
const t=Math.sin((a.y-b.y)*rad/2)**2+Math.cos(a.y*rad)*Math.cos(b.y*rad)*Math.sin((a.x-b.x)*rad/2)**2;
return 12742000*Math.asin(Math.min(1,Math.sqrt(t)))}
// 點亮的動畫：一圈光散開，火星往上飄
let ignition=null;
function ignite(id){if(!ready||mode!==1)return;ignition={id,t:performance.now()};const step=t=>{if(!ignition||ignition.id!==id)return;if(t-ignition.t>2300||mode!==1||document.hidden)ignition=null;paint();if(ignition)requestAnimationFrame(step)};requestAnimationFrame(step)}
function sparks(){const p=Math.min(1,Math.max(0,(performance.now()-ignition.t)/2300));pen.save();pen.lineWidth=2;pen.strokeStyle='#ffdb82';for(const d of[0,.2]){const t=(p-d)/(1-d);if(t<0)continue;pen.globalAlpha=(1-t)**2;pen.beginPath();pen.ellipse(0,0,20+145*t,10+72*t,0,0,7);pen.stroke()}pen.fillStyle='#fff0ad';for(let i=0;i<28;i++){const t=(p-i%7*.045)/.68;if(t<0||t>1)continue;pen.globalAlpha=Math.sin(t*Math.PI);pen.beginPath();pen.arc(Math.sin(i*2.4)*(18+t*55),-t*(95+i%6*18),1+i%3*.5,0,7);pen.fill()}pen.restore()}
// 環繞一個會所飛一圈；拖曳地圖就停。每一格都照地面的高重新對準
function orbit(a){if(!ready)return;endPilot();cancel();fly([a.x,a.y],17.4,60,-30);const r=route;tip(a.names[0]+'，拖曳地圖可以停下來');m.once('moveend',()=>arrive([a.x,a.y],r,()=>{const b0=m.getBearing(),z=m.getZoom(),t0=performance.now();const turn=t=>{if(route!==r||mode!==1||document.hidden)return;const k=Math.min(1,(t-t0)/17000);m.jumpTo({center:[a.x,a.y],zoom:z,pitch:60,bearing:b0+360*k});if(k<1)requestAnimationFrame(turn)};if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(turn)}))}
let clusters=[],dim=[];function paint(){
if(mode!==1||!ready)return;scene3d();
const w=$('map').clientWidth,h=$('map').clientHeight,D=Math.min(2,devicePixelRatio||1),W=Math.round(w*D),H=Math.round(h*D);
if(fog.width!==W||fog.height!==H){fog.width=W;fog.height=H}pen.setTransform(D,0,0,D,0,0);
pen.clearRect(0,0,w,h);pen.fillStyle='rgba(3,10,20,'+(0.18+0.44*Math.min(1,Math.max(0,(m.getZoom()-7)/4)))+')';pen.fillRect(0,0,w,h);
let z=m.getZoom(),lit=[],dark=[];
for(let a of halls){
let {x,y}=m.project([a.x,a.y]),r=Math.max(23,1000*512*2**z/(40075017*Math.cos(a.y*rad)));
if(x< -r||y< -r||x>w+r||y>h+r)continue;const e=Social.S.on?Social.glow(a.id):1,mine=visits[a.id];if(mine||(Social.S.on&&e>0)){lit.push([x,y,a]);r*=mine?1:.35+.5*e;let g=pen.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'black');g.addColorStop(.34,'black');g.addColorStop(1,'transparent');pen.globalCompositeOperation='destination-out';pen.fillStyle=g;pen.fillRect(x-r,y-r,r*2,r*2);pen.globalCompositeOperation='source-over'}
else if(x>=0&&x<w&&y>=0&&y<h+60)dark.push([x,y,a])
}
if(z<10){let shade=pen.createRadialGradient(w*.52,h*.48,0,w*.52,h*.48,Math.max(w,h)*.68);shade.addColorStop(.35,'transparent');shade.addColorStop(1,'rgba(0,6,18,.42)');pen.fillStyle=shade;pen.fillRect(0,0,w,h)}
if(m.getPitch()>20){let haze=pen.createLinearGradient(0,0,0,h*.44);haze.addColorStop(0,'rgba(160,202,215,'+Math.min(.35,m.getPitch()/180)+')');haze.addColorStop(1,'transparent');pen.fillStyle=haze;pen.fillRect(0,0,w,h*.44)}
clusters=[];
for(const [x,y,a] of lit){const e=Social.S.on?Social.glow(a.id):1;
if(x< -35||x>w+35||y< -35||y>h+35)continue;
let c=clusters.find(k=>Math.hypot(k.x-x,k.y-y)<36);
if(c){c.members.push(a);c.e=Math.min(1,Math.hypot(c.e,e))}else clusters.push({x,y,members:[a],e})
}
// 還沒有人點亮的會所：靠近看是沒點火的燈臺，遠看是暗的圖示，再遠是小點
dim=[];for(const [x,y,a] of dark){
 const gap=z>=15?44:z>=9.5?30:0;if(gap&&(dim.some(k=>Math.hypot(k.x-x,k.y-y)<gap)||clusters.some(k=>Math.hypot(k.x-x,k.y-y)<gap)))continue;
 pen.save();pen.translate(x,y);const k={x,y,a,up:0};
 if(z>=15){const top=city&&city.hallTop(a.id),lift=top?top.H*512*2**z/(40075017*Math.cos(a.y*rad))*Math.sin(m.getPitch()*rad):0;k.up=lift+90;pen.translate(0,-lift);if(!gold)pen.globalAlpha=.4;lamp3d(z,0)}
 else if(z>=9.5){pen.globalAlpha=.8;pen.fillStyle='#22364a';pen.strokeStyle='#8a7a55';pen.lineWidth=1.5;pen.beginPath();pen.arc(0,0,13,0,7);pen.fill();pen.stroke();pen.beginPath();pen.arc(0,0,12,0,7);pen.clip();pen.globalAlpha=.42;if(icon.complete&&icon.naturalWidth)pen.drawImage(icon,-14,-14,28,28)}
 else{pen.fillStyle='#c9ab6a';pen.globalAlpha=.75;pen.beginPath();pen.arc(0,0,2,0,7);pen.fill()}
 pen.restore();dim.push(k)
}
for(const k of clusters){const {x,y,members}=k;k.up=0;pen.save();pen.translate(x,y);if(ignition&&members.some(a=>a.id===ignition.id))sparks();let scale=Math.min(1,.65+Math.max(0,z-7)*.05);pen.scale(scale,scale);const e=Math.max(.12,k.e),R=34+46*e,halo=pen.createRadialGradient(0,0,5,0,0,R);pen.globalAlpha=.4+.6*e;
halo.addColorStop(0,'rgba(255,226,138,.78)');halo.addColorStop(.35,'rgba(255,186,64,.34)');halo.addColorStop(1,'rgba(255,164,40,0)');
pen.fillStyle=halo;pen.fillRect(-R,-R,2*R,2*R);pen.globalAlpha=1;if(z>=15&&members.length===1){const top=city&&city.hallTop(members[0].id);const lift=top?top.H*512*2**z/(40075017*Math.cos(members[0].y*rad))*Math.sin(m.getPitch()*rad):0;k.up=lift+90;pen.translate(0,-lift/scale);const id=members[0].id,on=Social.S.on?Math.max(Social.lamps(id),visits[id]?1:0):7;if(!visits[id])pen.globalAlpha=.78;lamp3d(z,on);pen.globalAlpha=1;pen.restore();continue}pen.shadowColor='#ffd155';pen.shadowBlur=14;pen.fillStyle='#ffcb6a';pen.beginPath();pen.arc(0,0,17,0,7);pen.fill();pen.beginPath();pen.arc(0,0,16,0,7);pen.clip();if(members.length>1){pen.shadowBlur=0;pen.fillStyle='#ffda87';pen.fillRect(-16,-16,32,32);pen.fillStyle='#16243a';pen.textAlign='center';pen.textBaseline='middle';pen.font='bold 18px system-ui';pen.fillText(members.length,0,0)}else if(icon.complete&&icon.naturalWidth)pen.drawImage($('lamp'),-18,-18,36,36);pen.restore()}
}
const icon=new Image();icon.id='lamp';icon.hidden=true;document.body.append(icon);icon.onload=paint;icon.src='192.png';
function journey(){const byId=new Map(halls.map(h=>[h.id,h]));return Object.keys(visits).filter(k=>visits[k]&&byId.has(k)).map(k=>byId.get(k))}
$('replay').onclick=()=>{if(!ready)return;$('panel').close();endPilot();tour(true)};
function summary(){$('replay').hidden=!journey().length;$('replay').disabled=!ready;let n=halls.filter(a=>visits[a.id]).length;$('hint').textContent=n+' / '+halls.length+' 已點亮';$('count').textContent='臺灣 · '+n+' / '+halls.length+' 個定位點';$('bar').max=halls.length;$('bar').value=n}
function list(){
let box=$('list');box.replaceChildren();const norm=s=>s.replaceAll('臺','台').replaceAll('巿','市').trim();
for(let a of (only?journey().reverse():halls).filter(a=>(!only||visits[a.id])&&norm([...a.names,...a.addr,...Catalog.words(a)].join(' ')).includes(norm($('q').value)))){
let row=document.createElement('article'),info=document.createElement('small'),nav=document.createElement('a'),fly=document.createElement('button');
row.textContent=(visits[a.id]?'✦ ':'○ ')+a.names.join('、');info.textContent=a.addr.join('／')+(visits[a.id]?' · '+visits[a.id]:'');nav.href='https://www.google.com/maps/dir/?api=1&destination='+a.y+','+a.x;nav.textContent='導航 ↗';nav.target='_blank';nav.rel='noopener';fly.textContent=visits[a.id]?'飛往燈臺':'查看位置';fly.disabled=!ready;fly.onclick=()=>{$('panel').close();go(a.x,a.y,16,48)};const more=document.createElement('button');more.textContent='打卡・禱告';more.onclick=()=>{$('panel').close();Social.open(a.id)};row.append(info,more,fly,nav);box.append(row)}
if(!box.children.length)box.textContent='沒有符合的據點';box.scrollTop=0}
$('book').onclick=()=>{endPilot();cancel();summary();list();$('panel').showModal()};$('filter').onclick=()=>{only=!only;$('filter').textContent=only?'顯示全部':'僅看已點亮';list()};$('q').oninput=list;
let session=0;function stop(){session++;clearTimeout(timeout);if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;first=last=null;$('start').disabled=false}
function report(msg){$('elapsed').value=msg.startsWith('✦')?10:last&&first!==null?(last.t-first)/1000:0;$('result').textContent=msg}
function sample(p){
if(watch===null||!$('check').open)return;
let {longitude:x,latitude:y,accuracy}=p.coords,t=p.timestamp;
if(![x,y,accuracy,t].every(Number.isFinite)||accuracy<0||accuracy>40||t>Date.now()+1000||Date.now()-t>5000){first=last=null;return report('定位精度不足，請稍候')}
let a,d=Infinity,second=Infinity;
for(let b of halls){let v=distance({x,y},b);if(v<d){second=d;d=v;a=b}else if(v<second)second=v}
if(d<=80&&(d+accuracy>80||second-d<=2*accuracy)){first=last=null;return report('定位範圍跨越打卡邊界或鄰近會所，請在安全處等候定位更準確')}
let label=a.names[0]+' · '+Math.round(d)+' 公尺';
if(d>80){first=last=null;return report(label+'，尚未抵達')}
if(Social.visitedToday(a.id)){stop();return report(label+'，今天已經打過卡了，明天再來')}
if(last&&t<=last.t)return;if(!last||last.id!==a.id||t-last.t>5000||t<last.t)first=t;
last={id:a.id,t};if(t-first<10000)return report(label+' · 請停留 '+Math.ceil((10000-t+first)/1000)+' 秒');
stop();let next={...visits,[a.id]:visits[a.id]||new Date().toLocaleDateString('zh-TW',{timeZone:'Asia/Taipei'})};
try{localStorage.setItem(key,JSON.stringify(next))}catch{return report('本機無法儲存，請允許網站儲存資料後重試')}
visits=next;summary();paint();const done='✦ '+a.names[0]+' 打卡成功';report(done);Social.visit(a.id).then(t=>report(done+'。'+t));go(a.x,a.y,16,45)}
$('gps').onclick=()=>{endPilot();cancel();report('');$('check').showModal()};$('check').onclose=stop;
$('start').onclick=()=>{if(!isSecureContext||!navigator.geolocation)return report('請使用 HTTPS 及支援定位的瀏覽器');$('start').disabled=true;report('正在取得位置…');
let token=++session;watch=navigator.geolocation.watchPosition(p=>{if(session===token)sample(p)},e=>{if(session!==token)return;stop();report(e.code===1?'定位未授權，可在瀏覽器設定開啟':'定位失敗，請重試')},{enableHighAccuracy:true,maximumAge:0,timeout:30000});
timeout=setTimeout(()=>{if(session!==token)return;stop();report('定位逾時，請重試')},65000)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch!==null){stop();report('已暫停定位')}});
const held=new Map();let frame=0,tipTimer,lastTick;
function endPilot(){brake();m?.keyboard?.enable();$('keys').hidden=true;$('pilot').classList.remove('on');$('tip').hidden=true}
function tip(t){clearTimeout(tipTimer);$('tip').textContent=t;$('tip').hidden=false;tipTimer=setTimeout(()=>$('tip').hidden=true,3000)}
function bindMap(){
m.on('click',e=>{
if(mode!==1)return;
let group=clusters.find(k=>Math.hypot(k.x-e.point.x,k.y-e.point.y)<18||(k.up&&Math.abs(k.x-e.point.x)<38&&e.point.y<k.y&&e.point.y>k.y-k.up));
if(group&&group.members.length>1){cancel();m.flyTo({center:[group.members[0].x,group.members[0].y],zoom:Math.min(19,m.getZoom()+3),duration:1500});return}
const cold=!group&&dim.find(k=>k.up&&Math.abs(k.x-e.point.x)<38&&e.point.y<k.y+12&&e.point.y>k.y-k.up);if(cold)return Social.open(cold.a.id);
let near=(group?group.members:halls).map(a=>{let p=m.project([a.x,a.y]);return {a,d:Math.hypot(p.x-e.point.x,p.y-e.point.y)}}).sort((a,b)=>a.d-b.d)[0];
if(near.d>20&&!(group&&group.up))return;
if(!group&&m.getZoom()<11){go(near.a.x,near.a.y,12,30);return}
Social.open(near.a.id)
})}
const pads=[...document.querySelectorAll('[data-move]')];
function beginFlight(){
 cancel();$('keys').hidden=false;$('pilot').classList.add('on');m.keyboard.disable()
}
$('pilot').onclick=()=>{if(!ready)return tip('地圖準備中');if(!$('keys').hidden)return endPilot();beginFlight();m.easeTo({pitch:52,duration:700})};
function light(){for(const b of pads)b.classList.toggle('pressed',[...held.values()].includes(b.dataset.move))}
function brake(){held.clear();cancelAnimationFrame(frame);frame=0;light()}
function release(id){held.delete(id);light();if(![...held.values()].some(v=>v!=='fast'))brake()}
function press(id,k){
 if(!ready||mode!==1||document.querySelector('dialog[open]'))return;
 if($('keys').hidden)beginFlight();
 held.set(id,k);light();
 if(!frame){cancel();lastTick=performance.now();frame=requestAnimationFrame(flightTick)}
}
function flightTick(t){
 const dt=Math.max(0,Math.min(50,t-lastTick))/1000;lastTick=t;
 const keys=new Set(held.values()),axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b));
 const speed=dt*(keys.has('fast')?2.4:1),p=m.project(m.getCenter());
 const dx=axis('right','left'),dy=axis('s','w'),step=220*speed/Math.max(1,Math.hypot(dx,dy));
 m.jumpTo({center:m.unproject([p.x+dx*step,p.y+dy*step]),bearing:m.getBearing()+axis('d','a')*65*dt,
 zoom:Math.max(0,Math.min(19,m.getZoom()+axis('e','q')*1.4*speed)),
 pitch:Math.max(0,Math.min(72,m.getPitch()+axis('up','down')*36*dt))});
 frame=requestAnimationFrame(flightTick)
}
for(const b of pads){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(e.pointerId,b.dataset.move)};
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>release(e.pointerId)
}
const flightKeys={KeyW:'w',KeyS:'s',KeyA:'a',KeyD:'d',KeyQ:'q',KeyE:'e',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',ShiftLeft:'fast',ShiftRight:'fast'};
window.addEventListener('keydown',e=>{
 if(!ready||mode!==1||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.target.isContentEditable||e.target.closest?.('input,textarea,select,dialog')||document.querySelector('dialog[open]'))return;
 const k=flightKeys[e.code],active=!$('keys').hidden;
 if(active&&e.code==='Escape'){endPilot();return}
 if(active&&e.code==='Space'&&!e.target.closest?.('button:not(#pilot),a')){e.preventDefault();brake();m.stop();return}
 if(!k||(k==='fast'&&!frame)||(!active&&k.length>1))return;
 e.preventDefault();e.stopPropagation();if(e.repeat)return;
 if(e.shiftKey&&k!=='fast'&&!held.has('ShiftRight'))held.set('ShiftLeft','fast');
 press(e.code,k)
},true);
window.addEventListener('keyup',e=>{if(held.has(e.code))release(e.code)});
window.addEventListener('blur',endPilot);
document.addEventListener('visibilitychange',()=>{if(document.hidden)endPilot()});
$('controls').addEventListener('click',endPilot,true);
show(0)
// 安裝到主畫面：能直接安裝的跳出安裝；iPhone 說明怎麼加
let setup=null;const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone,iphone=/iPhone|iPad/.test(navigator.userAgent);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();setup=e;$('install').hidden=false});window.addEventListener('appinstalled',()=>{$('install').hidden=true});
if(iphone&&!installed)$('install').hidden=false;$('install').onclick=async()=>{if(setup){await setup.prompt();setup=null;$('install').hidden=true}else tip('按瀏覽器的「分享」，再選「加入主畫面」')};
// 星空：銀河和星星畫一次；地球外圈的大氣光跟着地球走
function stars(){const c=$('space'),k=Math.min(2,devicePixelRatio||1),w=c.width=Math.round(c.clientWidth*k),h=c.height=Math.round(c.clientHeight*k),x=c.getContext('2d');if(!w||!h)return;let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647},gs=()=>(rnd()+rnd()+rnd()+rnd()-2)/2;
 const bg=x.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#050a18');bg.addColorStop(.5,'#081226');bg.addColorStop(1,'#03060e');x.fillStyle=bg;x.fillRect(0,0,w,h);
 const L=Math.hypot(w,h),A=-.95,at=(u,v)=>[w*.5+Math.cos(A)*u-Math.sin(A)*v,h*.46+Math.sin(A)*u+Math.cos(A)*v],puff=(a,b,r,q,o)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${q},${o})`);g.addColorStop(1,`rgba(${q},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
 x.globalCompositeOperation='lighter';for(let i=0;i<150;i++){const [a,b]=at((rnd()-.5)*L*1.1,gs()*L*.13);puff(a,b,L*(.03+rnd()*.075),['88,104,168','150,112,150','190,146,110','70,120,170'][i%4],.035+rnd()*.045)}
 x.globalCompositeOperation='source-over';for(let i=0;i<46;i++){const [a,b]=at((rnd()-.5)*L,gs()*L*.035);puff(a,b,L*(.012+rnd()*.03),'3,6,14',.3)}
 const n=w*h/k/k/150;for(let i=0;i<n;i++){const [a,b]=i%5<3?at((rnd()-.5)*L*1.1,gs()*L*.15):[rnd()*w,rnd()*h],big=rnd()**7;x.fillStyle=['#ffffff','#cfe0ff','#ffe9cc','#ffd2b0'][Math.floor(rnd()*4)];x.globalAlpha=Math.min(1,.22+.35*rnd()+big*.6);x.beginPath();x.arc(a,b,(.32+big*1.25)*k,0,7);x.fill();if(big>.8)puff(a,b,8*k,'190,215,255',.3)}x.globalAlpha=1}
function halo(){const e=$('halo');if(m.getZoom()>4.6||$('map').hidden){e.hidden=true;return}e.hidden=false;const c=m.getCenter(),p=m.project(c),R=512*2**m.getZoom()/(2*Math.PI)/Math.cos(c.lat*rad),d=1.5*$('map').clientHeight,q=d*R/Math.sqrt(d*d+2*d*R)/.765;e.style.width=e.style.height=2*q+'px';e.style.transform=`translate(${p.x-q}px,${p.y-q}px)`;$('space').style.transform=`translate(${-Math.sin(c.lng*rad)*3}%,${Math.sin(c.lat*rad)*3}%)`}
stars();let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;stars()}});
// 附近的會所：位置只在手機上用一次
$('nearby').onclick=()=>{cancel();if(!navigator.geolocation)return tip('這個瀏覽器不能定位');tip('正在找附近的會所…');navigator.geolocation.getCurrentPosition(p=>{const q={x:p.coords.longitude,y:p.coords.latitude},[d,a]=halls.map(h=>[distance(q,h),h]).sort((a,b)=>a[0]-b[0])[0];go(a.x,a.y,16.4,55);tip(a.names[0]+'，離你 '+(d<1000?Math.round(d)+' 公尺':(d/1000).toFixed(1)+' 公里'));const r=route;setTimeout(()=>{if(r===route)Social.open(a.id)},4200)},e=>tip(e.code===1?'沒有允許定位，可以在瀏覽器設定打開':'現在定位不到，請再試一次'),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})};
