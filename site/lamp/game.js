function streets(){
 const lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/16384)))/rad,lon=x=>x*360/16384-180;
 m.addSource('taichung',{type:'vector',tiles:[new URL('./',location.href).href+'{x}.pbf'],minzoom:14,maxzoom:14,bounds:[lon(13683.001),lat(7059.999),lon(13684.999),lat(7059.001)],attribution:'© OpenStreetMap contributors · OpenFreeMap · OpenMapTiles'});
 m.addLayer({id:'streets',type:'line',source:'taichung','source-layer':'transportation',minzoom:14,layout:{visibility:navigator.onLine&&!m.getSource('ofm').serialize().tiles[0].includes('/none/')?'none':'visible'},paint:{'line-color':'#92bfc2','line-opacity':.78,'line-width':['interpolate',['linear'],['zoom'],14,1,18,9]}});
 m.addLayer({id:'houses',type:'fill-extrusion',source:'taichung','source-layer':'building',minzoom:14,paint:{'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],6],0,'#f3ede0',24,'#e6e2d8',80,'#cfdde4'],'fill-extrusion-opacity':.94}});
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
function scene3d(now){
 if(sceneAsk||!ready||!now&&m.getZoom()<13)return;sceneAsk=1;const phone=matchMedia('(pointer:coarse)').matches,low=phone&&((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3),s=document.createElement('script');s.src='./scene3d.min.js';
 s.onload=()=>{try{gold=LAMP3D.makeSprite({hi:!phone})}catch(e){gold=null}
  try{city=LAMP3D.makeCity({map:m,halls:mappedHalls,models:MODEL,visited:id=>Social.S.on?Math.max(Social.glow(id),displayVisit(id)?.3:0):displayVisit(id)?1:0,low,mid:phone,local:{'13683/7059':'./13683.pbf','13684/7059':'./13684.pbf'}});m.addLayer(city.layer)}catch(e){console.warn(e);city=null}m.triggerRepaint()};
 s.onerror=()=>{sceneAsk=0};document.head.append(s)
}
let lampBox=[];
function venuePending(id){return MODEL[id]?.status==='venue-unverified'}
function pendingVenueMarker(){pen.globalAlpha=1;pen.shadowBlur=0;pen.fillStyle='#e7edf1';pen.strokeStyle='#697e87';pen.lineWidth=2.2;pen.beginPath();pen.arc(0,-13,14,0,Math.PI*2);pen.fill();pen.stroke();pen.font='bold 18px system-ui';pen.textAlign='center';pen.textBaseline='middle';pen.fillStyle='#435762';pen.fillText('?',0,-13)}
function lamp3d(z,n=7,id=null){if(id&&venuePending(id)){pendingVenueMarker();return;}
 const L=id&&typeof Loot==='object'?Loot:null,turn=L?L.angle(id):0,unit=Math.min(1.8,.7+.16*(z-15)+Math.max(0,z-16.5)*.45)*(L?L.scale(id):1),pit=Math.min(1.35,Math.max(.55,m.getPitch()*rad));
 if(L){const t=pen.getTransform(),d=Math.min(2,devicePixelRatio||1),k=Math.hypot(t.a,t.b)/d;lampBox.push({id,x:t.e/d,y:t.f/d,u:unit*k,tall:104*Math.sin(pit)*unit*k,lit:n>0});pen.rotate(L.tilt(id))}
 if(!gold||!gold.draw(pen,m.getBearing()*rad+turn,pit,unit,n)){if(turn)pen.scale(Math.cos(turn)||.02,1);lampLine(z)}
}
const key='lampstand.tw.visits',STORE=key,fog=$('fog'),pen=fog.getContext('2d');
let visits={},only=false,watch=null,timeout;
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
// ---- 霧與光圈：霧是各人自己的，自己打卡、禱告過的地方才散開；燈臺亮不亮是大家一起的 ----
// 照亮的半徑（公里）：第一次打卡約 3 公里，光越多越大，七盞燈全亮約 26 公里
const kmOf=xp=>.8*Math.max(20,xp)**.42;
function reach(id){const me=Social.S.on&&Social.S.me;if(me){const h=me.halls[id]||me.halls[Object.keys(DISPLAY_ALIAS).find(k=>DISPLAY_ALIAS[k]===id)],xp=h&&h.v+h.p?h.v*10+h.p*3+20:0;return xp?kmOf(xp):0}return displayVisit(id)?kmOf(20):0}
const burning=id=>Boolean(displayVisit(id)||(Social.S.on&&(Social.of(id)||{}).xp));
// 照亮了臺灣的百分之幾：在島上每隔約 2.4 公里取一點，看有沒有落在任何一個光圈裏
let grid=null,lightKey='',lightShare=0;
function coverage(){
 if(!grid){grid=[];const P=coast.coordinates.map(p=>{const R=p[0];let a=180,b=0,c=90,d=0;for(const [x,y] of R){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}return {R,a,b,c,d}});
  for(let y=21.9;y<26.4;y+=.0216)for(let x=118.1;x<122.1;x+=.0236)for(const {R,a,b,c,d} of P){if(x<a||x>b||y<c||y>d)continue;let k=false;for(let i=0,j=R.length-1;i<R.length;j=i++)if((R[i][1]>y)!==(R[j][1]>y)&&x<(R[j][0]-R[i][0])*(y-R[i][1])/(R[j][1]-R[i][1])+R[i][0])k=!k;if(k){grid.push([x,y]);break}}}
 const L=mappedHalls.map(a=>[a.x,a.y,reach(a.id)]).filter(q=>q[2]),key=L.map(q=>q[2].toFixed(2)+q[0]).join();if(key===lightKey)return lightShare;lightKey=key;let n=0;
 for(const [x,y] of grid)for(const [u,v,r] of L){const dy=(y-v)*110.9,dx=(x-u)*101.6;if(dx*dx+dy*dy<r*r){n++;break}}return lightShare=n/grid.length}
const percent=()=>{const p=coverage()*100;return p===0?'0':p<10?p.toFixed(1):Math.round(p)+''};
// 雲霧：一塊可以接起來的雲紋，跟着地圖走，不會浮在螢幕上滑
const cloud=(()=>{const S=512,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.fillStyle='rgba(222,233,240,.80)';x.fillRect(0,0,S,S);let s=11;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<150;i++){const u=rnd()*S,v=rnd()*S,r=36+rnd()*96,w=i%3;for(const a of[-S,0,S])for(const b of[-S,0,S]){const X=u+a,Y=v+b;if(X<-r||Y<-r||X>S+r||Y>S+r)continue;const g=x.createRadialGradient(X,Y,0,X,Y,r),q=w?'255,255,255':'178,199,212',o=w?.20:.17;g.addColorStop(0,`rgba(${q},${o})`);g.addColorStop(1,`rgba(${q},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}}return c})();
let veil=null;
function mist(w,h,z){pen.globalCompositeOperation='source-over';pen.globalAlpha=1;pen.clearRect(0,0,w,h);if(typeof Cruise==='object'&&Cruise.low&&Cruise.haze<.03)return;veil||=pen.createPattern(cloud,'repeat');const p=m.project([120.9,23.7]),far=Math.abs(p.x)+Math.abs(p.y)>2e6?{x:0,y:0}:p,k=.85*2**(z-Math.round(z));
 // 靠近時霧變淡，街道看得出來；遠看濃一點，海上最淡
 pen.globalAlpha=(z<6?.72:z<12?.84:Math.max(.62,.84-(z-12)*.07))*(typeof Cruise==='object'?Cruise.haze:1);veil.setTransform(new DOMMatrix([k,0,0,k*Math.max(.4,Math.cos(m.getPitch()*rad)),far.x%(512*k),far.y%(512*k)]));pen.fillStyle=veil;pen.fillRect(0,0,w,h);pen.globalAlpha=1;if(typeof Siege==='object')Siege.holes()}
function clear(x,y,r,tilt){pen.save();pen.translate(x,y);pen.scale(1,Math.max(.3,tilt));pen.globalCompositeOperation='destination-out';let g=pen.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#000');g.addColorStop(.68,'#000');g.addColorStop(.86,'rgba(0,0,0,.55)');g.addColorStop(1,'transparent');pen.fillStyle=g;pen.fillRect(-r,-r,2*r,2*r);
 pen.globalCompositeOperation='source-over';g=pen.createRadialGradient(0,0,r*.55,0,0,r);g.addColorStop(0,'rgba(255,214,96,0)');g.addColorStop(.62,'rgba(255,214,96,.09)');g.addColorStop(1,'rgba(255,214,96,0)');pen.fillStyle=g;pen.fillRect(-r,-r,2*r,2*r);pen.restore()}
// 貼地飛的時候：只畫前面兩公里半的燈臺，越遠越小，燈臺站在房子頂上
function street_(w,h){pen.globalCompositeOperation='source-over';clusters=[];dim=[];const o=m.getCenter(),b=m.getBearing()*rad,p=m.getPitch()*rad,F=h*1.5,D0=F*40075017*Math.cos(o.lat*rad)/(512*2**m.getZoom()),cx=o.lng-D0*Math.sin(p)*Math.sin(b)/(111320*Math.cos(o.lat*rad)),cy=o.lat-D0*Math.sin(p)*Math.cos(b)/110574,L=[];
for(const a of mappedHalls){const dx=(a.x-cx)*111320*Math.cos(cy*rad),dy=(a.y-cy)*110574,f=dx*Math.sin(b)+dy*Math.cos(b);if(f<25||f>2500||Math.abs(dx*Math.cos(b)-dy*Math.sin(b))>f*1.2)continue;L.push([f,a])}
L.sort((q,r)=>r[0]-q[0]);for(const [f,a] of L){const q=m.project([a.x,a.y]),depth=f*Math.sin(p)+D0*Math.cos(p)*Math.cos(p),top=city&&city.hallTop(a.id),up=top?top.H*F/depth*Math.sin(p):0,s=Math.max(.16,Math.min(1.25,190/depth)),lit=displayVisit(a.id)||(Social.S.on&&Social.lamps(a.id));pen.save();pen.translate(q.x,q.y-up);if(venuePending(a.id)){pen.scale(s,s);pendingVenueMarker();pen.restore();dim.push({x:q.x,y:q.y,a,up:up+26*s});continue;}if(lit){const g=pen.createRadialGradient(0,-40*s,4,0,-40*s,110*s);g.addColorStop(0,'rgba(255,214,110,.6)');g.addColorStop(1,'rgba(255,190,70,0)');pen.fillStyle=g;pen.fillRect(-120*s,-160*s,240*s,240*s)}pen.scale(s,s);if(!lit)pen.globalAlpha=.75;siege_(a.id);lamp3d(17,lit?Math.max(1,Social.S.on?Social.lamps(a.id):1):0);pen.restore();const k={x:q.x,y:q.y,a,up:up+90*s};dim.push(k)}pen.globalAlpha=1}
const siege_=id=>{if(typeof Siege==='object')Siege.lamp(id)};
let clusters=[],dim=[];function paint(){if(typeof Siege==='object'&&Siege.D){pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,fog.width,fog.height);return}lampBox=[];paint_();if(mode===1&&ready&&typeof Siege==='object')Siege.paint($('map').clientWidth,$('map').clientHeight,m.getZoom());if(mode===1&&ready&&typeof Loot==='object')Loot.after(lampBox)}
function paint_(){
if(mode!==1||!ready)return;scene3d();
const w=$('map').clientWidth,h=$('map').clientHeight,D=Math.min(2,devicePixelRatio||1),W=Math.round(w*D),H=Math.round(h*D);
if(fog.width!==W||fog.height!==H){fog.width=W;fog.height=H}pen.setTransform(D,0,0,D,0,0);
let z=m.getZoom(),lit=[],dark=[];const tilt=Math.cos(m.getPitch()*rad),px=512*2**z/40075017;
mist(w,h,z);
// 光圈：照亮的半徑由這個會所的光決定（reach，公里），任何縮放都是同一塊地
const low=typeof Cruise==='object'&&Cruise.low;if(low)return street_(w,h);
for(const a of mappedHalls){
 const {x,y}=m.project([a.x,a.y]),km=reach(a.id),r=Math.max(km?15:0,km*1000*px/Math.cos(a.y*rad));
 if(km&&x>-r&&y>-r&&x<w+r&&y<h+r)clear(x,y,r,tilt);
 if(x<-40||y<-40||x>w+40||y>h+300)continue;if(km||burning(a.id))lit.push([x,y,a]);else dark.push([x,y,a])
}
pen.globalCompositeOperation='source-over';
clusters=[];
for(const [x,y,a] of lit){const e=Social.S.on?Math.max(Social.glow(a.id),displayVisit(a.id)?.3:0):1;
if(x< -35||x>w+35||y< -35||y>h+35)continue;
let c=clusters.find(k=>Math.hypot(k.x-x,k.y-y)<36);
if(c){c.members.push(a);c.e=Math.min(1,Math.hypot(c.e,e))}else clusters.push({x,y,members:[a],e})
}
// 還沒有人點亮的會所：靠近看是沒點火的燈臺，遠看是暗的圖示，再遠是小點
dim=[];for(const [x,y,a] of dark){
 const gap=z>=15?44:z>=9.5?30:0;if(gap&&(dim.some(k=>Math.hypot(k.x-x,k.y-y)<gap)||clusters.some(k=>Math.hypot(k.x-x,k.y-y)<gap)))continue;
 pen.save();pen.translate(x,y);const k={x,y,a,up:0};
 if(z>=15){const top=city&&city.hallTop(a.id),lift=top?top.H*512*2**z/(40075017*Math.cos(a.y*rad))*Math.sin(m.getPitch()*rad):0;k.up=lift+90;pen.translate(0,-lift);if(!gold)pen.globalAlpha=.4;lamp3d(z,0,a.id)}
 else if(z>=9.5){pen.globalAlpha=.8;pen.fillStyle='#ffffff';pen.strokeStyle='#a9bac4';pen.lineWidth=1.5;pen.beginPath();pen.arc(0,0,13,0,7);pen.fill();pen.stroke();pen.globalAlpha=.38;if(icon.complete&&icon.naturalWidth)pen.drawImage(icon,-8.5,-8.5,17,17)}
 else{pen.fillStyle='#6f8796';pen.globalAlpha=.8;pen.beginPath();pen.arc(0,0,2,0,7);pen.fill()}
 pen.restore();dim.push(k)
}
for(const k of clusters){const {x,y,members}=k;k.up=0;pen.save();pen.translate(x,y);if(members.length===1&&venuePending(members[0].id)){const top=city&&city.hallTop(members[0].id),lift=z>=15&&top?top.H*512*2**z/(40075017*Math.cos(members[0].y*rad))*Math.sin(m.getPitch()*rad):0;k.up=lift+25;pen.translate(0,-lift);pendingVenueMarker();pen.restore();continue;}if(ignition&&members.some(a=>a.id===ignition.id))sparks();let scale=Math.min(1,.65+Math.max(0,z-7)*.05);pen.scale(scale,scale);const e=Math.max(.12,k.e),R=z<13?26+10*e:34+46*e,halo=pen.createRadialGradient(0,0,5,0,0,R);pen.globalAlpha=(.4+.6*e)*(members.some(a=>displayVisit(a.id)||(Social.of(a.id)||{v:+!Social.S.on}).v>0)?1:.45);
halo.addColorStop(0,'rgba(255,226,120,.95)');halo.addColorStop(.35,'rgba(255,200,70,.42)');halo.addColorStop(1,'rgba(255,164,40,0)');
pen.fillStyle=halo;pen.fillRect(-R,-R,2*R,2*R);pen.globalAlpha=1;if(z>=15&&members.length===1){const top=city&&city.hallTop(members[0].id);const lift=top?top.H*512*2**z/(40075017*Math.cos(members[0].y*rad))*Math.sin(m.getPitch()*rad):0;k.up=lift+90;pen.translate(0,-lift/scale);const id=members[0].id,on=Social.S.on?Math.max(Social.lamps(id),displayVisit(id)?1:0):7;if(!displayVisit(id))pen.globalAlpha=.78;siege_(id);lamp3d(z,on,id);pen.globalAlpha=1;pen.restore();continue}pen.shadowColor='#b8740066';pen.shadowBlur=8;const here=members.some(a=>displayVisit(a.id)||(Social.of(a.id)||{v:+!Social.S.on}).v>0);const gold_=pen.createLinearGradient(0,-17,0,17);gold_.addColorStop(0,'#ffe58a');gold_.addColorStop(1,'#ffc02e');pen.fillStyle=here?gold_:'#fffaf0';pen.beginPath();pen.arc(0,0,here?17:14.5,0,7);pen.fill();pen.shadowBlur=0;pen.lineWidth=here?2:2.5;pen.strokeStyle=here?'#fff':'#e9a92a';pen.stroke();if(members.length>1){pen.fillStyle='#4a2a00';pen.textAlign='center';pen.textBaseline='middle';pen.font='bold 16px system-ui';pen.fillText(members.length,0,1)}else if(icon.complete&&icon.naturalWidth)pen.drawImage(icon,-11,-11,22,22);pen.restore()}
}
const icon=new Image();icon.id='lamp';icon.hidden=true;document.body.append(icon);icon.onload=paint;icon.src='lamp.png';
function displayVisit(id){const old=Object.keys(DISPLAY_ALIAS).find(k=>DISPLAY_ALIAS[k]===id&&visits[k]);return visits[id]||(old&&visits[old])}
function journey(){const byId=new Map(activeHalls.map(h=>[h.id,h]));return [...new Set(Object.keys(visits).filter(k=>visits[k]).map(canonicalHallId))].map(k=>byId.get(k)).filter(Boolean)}
$('replay').onclick=()=>{if(!ready)return;$('panel').close();endPilot();Cruise.own()};
function summary(){$('replay').hidden=!journey().length;$('replay').disabled=!ready;let n=activeHalls.filter(a=>displayVisit(a.id)).length;$('count').textContent='臺灣 · '+n+' / '+activeHalls.length+' 個定位點';$('bar').max=activeHalls.length;$('bar').value=n}
function list(){
let box=$('list');box.replaceChildren();const norm=s=>s.replaceAll('臺','台').replaceAll('巿','市').trim();
for(let a of (only?journey().reverse():activeHalls).filter(a=>(!only||displayVisit(a.id))&&norm([...a.names,...a.addr,...Catalog.words(a)].join(' ')).includes(norm($('q').value)))){
let row=document.createElement('article'),info=document.createElement('small'),nav=document.createElement('a'),fly=document.createElement('button');
row.textContent=(displayVisit(a.id)?'✦ ':'○ ')+a.names.join('、');info.textContent=a.addr.join('／')+(displayVisit(a.id)?' · '+displayVisit(a.id):'');const allowed=hallActionAllowed(a.id);nav.href=allowed?'https://www.google.com/maps/dir/?api=1&destination='+a.y+','+a.x:'https://www.google.com/maps/search/?api=1&query='+a.y+','+a.x;nav.textContent=allowed?'導航 ↗':'實景參考位置 ↗';if(!allowed)info.textContent+=' · 現行聚會地點待核，暫停新打卡';nav.target='_blank';nav.rel='noopener';fly.textContent=visits[a.id]?'飛往燈臺':'查看位置';fly.disabled=!ready;fly.onclick=()=>{$('panel').close();go(a.x,a.y,16,48)};const more=document.createElement('button');more.textContent=allowed?'打卡・禱告':'查看實景與舊紀錄';more.onclick=()=>{$('panel').close();Social.open(a.id)};if(MODEL[a.id]?.noLocation){more.textContent='查看查核資料與舊紀錄';row.append(info,more)}else row.append(info,more,fly,nav);box.append(row)}
for(const old of halls.filter(a=>DISPLAY_ALIAS[a.id]&&visits[a.id]&&norm([...a.names,...a.addr].join(' ')).includes(norm(q.value)))){const row=document.createElement('article'),info=document.createElement('small'),b=document.createElement('button');row.textContent='歷史記錄 · '+old.names[0];info.textContent='舊編號紀錄保留 · '+visits[old.id]+'（2013門牌整編）';b.textContent='查看歷史記錄';b.onclick=()=>{ panel.close();Social.open(old.id) };row.append(info,b);box.append(row)}if(!box.children.length)box.textContent='沒有符合的據點';box.scrollTop=0}
$('book').onclick=()=>{endPilot();cancel();summary();list();$('panel').showModal()};$('filter').onclick=()=>{only=!only;$('filter').textContent=only?'顯示全部':'僅看已點亮';list()};$('q').oninput=list;
// 打過卡就可以看誰也在這裏
function near_(id){const c=$('c-spin');c.hidden=!Loot.can(id);c.onclick=()=>{$('check').close();Loot.open(id)};const b=$('c-near');b.hidden=!Social.S.me;b.onclick=()=>{$('check').close();Friends.here(id)}}
// 打卡的定位：粗的（基地臺、Wi-Fi）和準的（GPS）一起問，先到先用，越來越準。時間用時鐘算，一筆不準的位置不會讓它從頭來
const STAY=5000,AREA=80;let session=0,fix=null,since=0,spotAt=null,chosen=null,began=0;
function stop(){session++;clearInterval(timeout);if(watch!==null)for(const i of watch)navigator.geolocation.clearWatch(i);watch=fix=chosen=spotAt=null;since=0;$('c-pick').hidden=true;$('start').disabled=false}
// 大圓環：數字（距離或倒數）、單位、主要的話、補充的話
function report(msg,o={}){const ok=msg.startsWith('✦'),v=ok?1:since?Math.min(1,(Date.now()-since)/STAY):0,d=$('dial');$('elapsed').value=v;d.dataset.state=ok?'ok':o.state||(msg?'bad':'find');$('dial-p').style.strokeDasharray=o.state==='hold'?v*100+' 100':'';
const n=ok?'✓':String(o.n??(o.state==='find'||o.state==='send'?'…':'!'));$('dial-n').textContent=n;$('dial-n').classList.toggle('long',n.length>3);$('dial-u').textContent=o.u||'';if($('result').textContent!==msg)$('result').textContent=msg;$('result-s').textContent=o.s||'';$('start').hidden=watch!==null||ok||o.state==='send';$('c-around').hidden=!(o.state==='far')}
function sample(p){const {longitude:x,latitude:y,accuracy:r}=p.coords;if(watch===null||![x,y,r].every(Number.isFinite)||r<0||Date.now()-p.timestamp>60000)return;const t=Date.now();if(!fix||r<=fix.r*1.2||t-fix.t>15000)fix={x,y,r,t};weigh()}
function weigh(){
if(watch===null||!$('check').open)return;
if(!fix)return report(Date.now()-began>15000?'還沒有找到位置':'正在找你的位置',{state:'find',u:Math.floor((Date.now()-began)/1000)+' 秒',s:Date.now()-began>15000?'走到窗邊或室外會快一點，也請確認手機的定位是打開的':'手機問你的時候，請按「允許」'});
const L=visitHalls.map(h=>({h,d:distance(fix,h)})).sort((a,b)=>a.d-b.d),lim=AREA+Math.min(fix.r,100)*.7,off='定位誤差約 '+Math.round(fix.r)+' 公尺';
if(fix.r>200){since=0;return report('位置還不夠準，正在找更準的',{state:'rough',n:'±'+(fix.r<1000?Math.round(fix.r):Math.round(fix.r/1000)),u:fix.r<1000?'公尺':'公里',s:'走到窗邊或室外會快一點'})}
const blocked=mappedHalls.filter(h=>!hallActionAllowed(h.id)).map(h=>({h,d:distance(fix,h)})).sort((a,b)=>a.d-b.d)[0];if(blocked&&blocked.d<=lim&&blocked.d<=(L[0]?.d??Infinity)){since=0;chosen=null;$('c-pick').hidden=true;return report(blocked.h.names[0]+'：現行聚會地址待核，暫停在此打卡',{state:'bad',s:off})}
const near=L.filter(q=>q.d<=lim);if(!near.length){since=0;$('c-pick').hidden=true;const km=L[0].d>=1000,n=km?(L[0].d/1000).toFixed(L[0].d<1e5?1:0):Math.round(L[0].d),u=km?'公里':'公尺';return report('離'+Near.short(L[0].h)+'還有 '+n+' '+u,{state:'far',n,u,s:'走到會所就會自動打卡。'+off})}
// 附近不只一處、定位分不出來：讓人自己選
const same=near.filter(q=>q.d-near[0].d<Math.max(20,fix.r));if(chosen&&!near.some(q=>q.h.id===chosen))chosen=null;
const box=$('c-pick'),key=same.length>1?same.map(q=>q.h.id).join():'';if(box.dataset.k!==key||box.hidden!==!key){box.dataset.k=key;box.hidden=!key;box.replaceChildren(...(key?same.slice(0,5).map(q=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=Near.short(q.h);b.dataset.id=q.h.id;b.onclick=()=>{chosen=q.h.id;weigh()};return b}):[]))}for(const b of box.children)b.classList.toggle('gold',b.dataset.id===chosen);
const got=chosen?near.find(q=>q.h.id===chosen):near[0],a=got.h,label=Near.short(a)+' · '+Math.round(got.d)+' 公尺';
if((chosen||!key)&&Social.visitedToday(a.id)){stop();near_(a.id);return report('✦ 今天已經在'+Near.short(a)+'打過卡了',{s:'明天再來'})}
since||=Date.now();if(Date.now()-since<STAY)return report(key&&!chosen?'附近不只一處，請選你在的會所':label,{state:'hold',n:Math.ceil((STAY-Date.now()+since)/1000),u:'秒',s:'請停在這裏，不要離開這一頁'});
if(key&&!chosen)return report('附近不只一處，請選你在的會所',{state:'hold',n:'？',s:'點一下你在的那一處'});
if(!hallActionAllowed(a.id)){stop();return report('現行聚會地址待核，暫停在此打卡')}
const at={x:+fix.x.toFixed(5),y:+fix.y.toFixed(5),r:Math.round(fix.r),t:fix.t};stop();const turn=session;report('正在核對位置',{state:'send',s:Near.short(a)});$('start').disabled=true;
Social.visit(a.id,at).then(([ok,t])=>{if(session===turn)$('start').disabled=false;if(!ok)return session===turn?report(t):tip(t);
let next={...visits,[a.id]:visits[a.id]||new Date().toLocaleDateString('zh-TW',{timeZone:'Asia/Taipei'})};try{Social.keep(next)}catch{return report('本機無法儲存，請允許網站儲存資料後重試')}
visits=next;summary();paint();if(session!==turn)return;report('✦ '+Near.short(a)+' 打卡成功',{s:t});near_(a.id);if(Loot.can(a.id))setTimeout(()=>{if(session===turn&&$('check').open)Loot.open(a.id)},1500)});go(a.x,a.y,16,45)}
// 一次定位：先給粗的，準的來了再更新
function locate(ok,no,age=60000){if(!navigator.geolocation)return tip('這個瀏覽器不能定位');let best=Infinity,bad=0;const good=p=>{if(p.coords.accuracy<best){const first=best===Infinity;best=p.coords.accuracy;ok(p,first)}},err=e=>{if(++bad===2&&best===Infinity)no(e)};
navigator.geolocation.getCurrentPosition(good,err,{enableHighAccuracy:false,timeout:12000,maximumAge:age});navigator.geolocation.getCurrentPosition(good,err,{enableHighAccuracy:true,timeout:25000,maximumAge:15000})}
const lost=e=>tip(e.code===1?'沒有允許定位，可以在瀏覽器設定打開':'現在定位不到，走到窗邊或室外再試一次');
$('gps').onclick=()=>{endPilot();cancel();$('c-near').hidden=$('c-spin').hidden=true;$('check').showModal();$('start').onclick()};$('check').onclose=stop;$('c-around').onclick=()=>{$('check').close();Near.start()};
$('start').onclick=()=>{if(!isSecureContext||!navigator.geolocation)return report('請使用 HTTPS 及支援定位的瀏覽器');$('start').disabled=true;$('c-near').hidden=$('c-spin').hidden=true;
const token=++session,on=p=>{if(session===token)sample(p)},no=e=>{if(session!==token||e.code!==1)return;stop();report('沒有允許定位',{s:'請到瀏覽器的網站設定，把「位置」改成允許，再試一次'})};fix=null;began=Date.now();
watch=[false,true].map(h=>navigator.geolocation.watchPosition(on,no,{enableHighAccuracy:h,maximumAge:h?5000:30000,timeout:60000}));timeout=setInterval(()=>{if(session!==token)return;if(!fix&&Date.now()-began>120000){stop();return report('找不到位置',{s:'請確認手機的定位是打開的，走到窗邊再試一次'})}weigh()},500);weigh()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch!==null){stop();report('定位停下來了',{s:'離開這一頁就會停，按下面再開始'})}});
const held=new Map();let frame=0,tipTimer,lastTick;
function endPilot(){brake();m?.keyboard?.enable();$('keys').hidden=true;$('pilot').classList.remove('on');$('tip').hidden=true;typeof Cruise==='object'&&Cruise.close()}
function tip(t){clearTimeout(tipTimer);$('tip').textContent=t;$('tip').hidden=false;try{$('tip').hidePopover();$('tip').showPopover()}catch{}tipTimer=setTimeout(()=>$('tip').hidden=true,3000)}
function bindMap(){Cruise.bind();m.on('render',compass);if(typeof Friends==='object')Friends.pins();
m.on('click',e=>{
if(mode!==1)return;if(typeof Route==='object'&&Route.take(e.lngLat))return;if(typeof Siege==='object'&&Siege.take(e.point))return;
let group=clusters.find(k=>Math.hypot(k.x-e.point.x,k.y-e.point.y)<18||(k.up&&Math.abs(k.x-e.point.x)<38&&e.point.y<k.y&&e.point.y>k.y-k.up));
if(group&&group.members.length>1){cancel();m.flyTo({center:[group.members[0].x,group.members[0].y],zoom:Math.min(19,m.getZoom()+3),duration:1500});return}
const cold=!group&&dim.find(k=>k.up&&Math.abs(k.x-e.point.x)<38&&e.point.y<k.y+12&&e.point.y>k.y-k.up);if(cold)return Social.open(cold.a.id);
let near=(group?group.members:mappedHalls).map(a=>{let p=m.project([a.x,a.y]);return {a,d:Math.hypot(p.x-e.point.x,p.y-e.point.y)}}).sort((a,b)=>a.d-b.d)[0];
if(near.d>20&&!(group&&group.up))return;
if(!group&&m.getZoom()<11){go(near.a.x,near.a.y,12,30);return}
Social.open(near.a.id)
})}
const pads=[...document.querySelectorAll('[data-move]')];
function beginFlight(){
 cancel();$('keys').hidden=false;$('pilot').classList.add('on');m.keyboard.disable();Cruise.show()
}
$('pilot').onclick=()=>{if(!ready)return tip('地圖準備中');if(mode!==1)show(1);if(!$('keys').hidden)return endPilot();Cruise.all()};
function light(){for(const b of pads)b.classList.toggle('pressed',[...held.values()].includes(b.dataset.move))}
function brake(){held.clear();cancelAnimationFrame(frame);frame=0;light()}
function release(id){held.delete(id);light();if(![...held.values()].some(v=>v!=='fast'))brake()}
function press(id,k){
 if(!ready||mode!==1||document.querySelector('dialog[open]'))return;
 if($('keys').hidden)beginFlight();else if(Cruise.S.auto){cancel();Cruise.manual()}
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
 if(active&&e.code==='Space'&&!e.target.closest?.('button:not(#pilot),a')){e.preventDefault();brake();cancel();Cruise.manual();return}
 if(active&&e.code==='KeyF'){e.preventDefault();if(!e.repeat&&!Cruise.S.auto)Cruise.begin();return}
 if(!k||(k==='fast'&&!frame)||(!active&&k.length>1))return;
 e.preventDefault();e.stopPropagation();if(e.repeat)return;
 if(e.shiftKey&&k!=='fast'&&!held.has('ShiftRight'))held.set('ShiftLeft','fast');
 press(e.code,k)
},true);
window.addEventListener('keyup',e=>{if(held.has(e.code))release(e.code)});
window.addEventListener('blur',brake);
document.addEventListener('visibilitychange',()=>{if(document.hidden)brake()});
// 視角：定位、指北、立體／俯視、全臺、放大縮小。飛行中按了就改手動
let dot=null;const look=o=>{if(!ready)return;cancel();Cruise.manual();m.easeTo({duration:600,...o})};
$('v-north').onclick=()=>look({bearing:0});$('v-tilt').onclick=()=>look({pitch:m.getPitch()>8?0:55});$('v-in').onclick=()=>look({zoom:m.getZoom()+1,duration:300});$('v-out').onclick=()=>look({zoom:Math.max(5,m.getZoom()-1),duration:300});$('v-all').onclick=()=>{endPilot();home()};
function compass(){$('needle').style.transform=`rotate(${-m.getBearing()}deg)`;const flat=m.getPitch()<=8,b=$('v-tilt').lastChild;if(b.textContent!==(flat?'立體':'俯視'))b.textContent=flat?'立體':'俯視'}
$('more').onclick=()=>{endPilot();cancel();$('m-install').hidden=$('install').hidden;$('m-globe').hidden=mode===0;$('menu').showModal()};$('m-bag').onclick=()=>{$('menu').close();Loot.book()};$('my-bag').onclick=()=>{$('panel').close();Loot.book()};$('m-globe').onclick=()=>{$('menu').close();show(0)};$('m-install').onclick=()=>{$('menu').close();$('install').click()};
show(0)
// 安裝到主畫面：能直接安裝的跳出安裝；iPhone 說明怎麼加
let setup=null;const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone,iphone=/iPhone|iPad/.test(navigator.userAgent);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();setup=e;$('install').hidden=false});window.addEventListener('appinstalled',()=>{$('install').hidden=true});
if(iphone&&!installed)$('install').hidden=false;$('install').onclick=async()=>{if(setup){await setup.prompt();setup=null;$('install').hidden=true}else tip('按瀏覽器的「分享」，再選「加入主畫面」')};
// 天空：上面是銀河和星星，往下轉成黎明，畫一次；地球外圈的大氣光跟着地球走
function stars(){const c=$('space'),k=Math.min(2,devicePixelRatio||1),w=c.width=Math.round(c.clientWidth*k),h=c.height=Math.round(c.clientHeight*k),x=c.getContext('2d');if(!w||!h)return;let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647},gs=()=>(rnd()+rnd()+rnd()+rnd()-2)/2;
 const bg=x.createLinearGradient(0,0,0,h);[[0,'#0d3a78'],[.26,'#1f64ad'],[.50,'#4d9bd6'],[.70,'#a3d3ee'],[.84,'#e9f5fa'],[1,'#fff6dc']].forEach(q=>bg.addColorStop(...q));x.fillStyle=bg;x.fillRect(0,0,w,h);
 const L=Math.hypot(w,h),A=-.95,at=(u,v)=>[w*.5+Math.cos(A)*u-Math.sin(A)*v,h*.46+Math.sin(A)*u+Math.cos(A)*v],fade=b=>Math.max(0,Math.min(1,1.25-b/h*1.9)),puff=(a,b,r,q,o)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${q},${o})`);g.addColorStop(1,`rgba(${q},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
 x.globalCompositeOperation='lighter';for(let i=0;i<150;i++){const [a,b]=at((rnd()-.5)*L*1.1,gs()*L*.13);puff(a,b,L*(.03+rnd()*.075),['150,190,255','214,190,255','255,214,190','140,220,255'][i%4],(.05+rnd()*.05)*fade(b))}
 x.globalCompositeOperation='source-over';
 const n=w*h/k/k/150;for(let i=0;i<n;i++){const [a,b]=i%5<3?at((rnd()-.5)*L*1.1,gs()*L*.15):[rnd()*w,rnd()*h],big=rnd()**7;x.fillStyle=['#ffffff','#cfe0ff','#ffe9cc','#ffd2b0'][Math.floor(rnd()*4)];x.globalAlpha=Math.min(1,.3+.35*rnd()+big*.6)*fade(b);x.beginPath();x.arc(a,b,(.32+big*1.25)*k,0,7);x.fill();if(big>.8)puff(a,b,9*k,'255,255,255',.4*fade(b))}x.globalAlpha=1}
function halo(){const e=$('halo');if(m.getZoom()>4.6||$('map').hidden){e.hidden=true;return}e.hidden=false;const c=m.getCenter(),p=m.project(c),R=512*2**m.getZoom()/(2*Math.PI)/Math.cos(c.lat*rad),d=1.5*$('map').clientHeight,q=d*R/Math.sqrt(d*d+2*d*R)/.765;e.style.width=e.style.height=2*q+'px';e.style.transform=`translate(${p.x-q}px,${p.y-q}px)`;$('space').style.transform=`translate(${-Math.sin(c.lng*rad)*3}%,${Math.sin(c.lat*rad)*3}%)`}
stars();let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;stars()}});
// 附近的會所：位置只在手機上用一次
$('nearby').onclick=()=>{$('catalog').close();if(mode!==1)show(1);cancel();tip('正在找附近的會所…');locate((p,first)=>{if(!first)return;const q={x:p.coords.longitude,y:p.coords.latitude},[d,a]=visitHalls.map(h=>[distance(q,h),h]).sort((a,b)=>a[0]-b[0])[0];go(a.x,a.y,16.4,55);tip(a.names[0]+'，離你 '+(d<1000?Math.round(d)+' 公尺':(d/1000).toFixed(1)+' 公里'));const r=route;setTimeout(()=>{if(r===route)Social.open(a.id)},4200)},lost)};
