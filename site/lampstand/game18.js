const legacyHallActionAllowed=a=>typeof HALL_ACTION_BLOCKED==='object'&&!Object.hasOwn(HALL_ACTION_BLOCKED,a.id);
const legacyNoLocation=a=>typeof HALL_NO_LOCATION==='object'&&HALL_NO_LOCATION.includes(a.id);
function streets(){
 const lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/16384)))/rad,lon=x=>x*360/16384-180;
 m.addSource('taichung',{type:'vector',tiles:[new URL('./',location.href).href+'{x}.pbf'],minzoom:14,maxzoom:14,bounds:[lon(13683.001),lat(7059.999),lon(13684.999),lat(7059.001)],attribution:'© OpenStreetMap contributors · OpenFreeMap · OpenMapTiles'});
 m.addLayer({id:'streets',type:'line',source:'taichung','source-layer':'transportation',minzoom:14,paint:{'line-color':'#92bfc2','line-opacity':.78,'line-width':['interpolate',['linear'],['zoom'],14,1,18,9]}});
 m.addLayer({id:'houses',type:'fill-extrusion',source:'taichung','source-layer':'building',minzoom:14,paint:{'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],6],0,'#335364',24,'#638394',80,'#accacc'],'fill-extrusion-opacity':.94}});
}
function lamp3d(z,phase=1){
 const c=pen,angle=m.getBearing()*rad,tilt=Math.max(.55,m.getPitch()*rad),cos=Math.cos,sin=Math.sin;
 const point=(x,y,h)=>[(x*cos(angle)+y*sin(angle)),(y*cos(angle)-x*sin(angle))*cos(tilt)-h*sin(tilt)];
 c.save();let size=Math.min(1.3,.7+.16*(z-15));c.scale(size,size);
 function disk(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 let brass=c.createLinearGradient(-50,0,50,0);['#bc7622','#fff3aa','#d49333','#fffacd','#a86214'].forEach((a,i)=>brass.addColorStop(i/4,a));
 disk(0,0,23,9,'#17222baa');disk(0,-3,20,7,brass);disk(0,-8,14,5,brass);
 function pipe(path,width){c.beginPath();for(let p of path)c.lineTo(...p);c.lineCap='round';c.lineJoin='round';c.lineWidth=width+2;c.strokeStyle='#77441d';c.stroke();c.lineWidth=width;c.strokeStyle=brass;c.stroke();c.translate(-.7,-.6);c.strokeStyle='#ffef9f';c.lineWidth=1;c.stroke();c.translate(.7,.6)}
 pipe([point(0,0,8),point(0,0,102)],7);
 for(let side of [-1,1])for(let j=1;j<=3;j++){let r=j*16;pipe(Array.from({length:20},(_,i)=>point(side*r*sin(i*Math.PI/38),0,94-r*cos(i*Math.PI/38))).concat([point(side*r,0,102)]),4)}
 for(let j=-3;j<=3;j++){let [x,y]=point(j*16,0,102);disk(x,y,6,3,brass);if(phase<0.12+Math.abs(j)*.15)continue;c.shadowColor='#ffb12a';c.shadowBlur=16;disk(x,y-7,3.6,6,'#ffbc40');disk(x,y-6,1.9,4,'#fffdd4');c.shadowBlur=0}
 c.restore()
}
const fog=$('fog'),pen=fog.getContext('2d');
let visits={},only=false,watch=null,timeout,first=null,last=null;

function distance(a,b){
const t=Math.sin((a.y-b.y)*rad/2)**2+Math.cos(a.y*rad)*Math.cos(b.y*rad)*Math.sin((a.x-b.x)*rad/2)**2;
return 12742000*Math.asin(Math.min(1,Math.sqrt(t)))}
let ignition=null;
function ignite(a){
 if(!ready||mode!==1||!visits[a.id])return;
 ignition={id:a.id,start:performance.now()};
 function render(t){
 if(!ignition||ignition.id!==a.id)return;
 if(t-ignition.start>=2300||mode!==1||document.hidden)ignition=null;
 paint();if(ignition)requestAnimationFrame(render)
 }
 requestAnimationFrame(render)
}
const landmarks=[
 ['nantou','台灣中部相調中心','中部相調中心',32,17.95],
 ['fx','台中市召會復興大樓','臺中復興大樓',23,18.45],
 ['tp','台北市召會三會所','臺北三會所',0,18.85],
 ['zy','台北市召會六十會所','忠義訓練中心 · 臺北六十會所',38,18.65],
 ['xj','台北市召會六會所','信基大樓 · 臺北六會所',180,17.85]
].map(([id,name,label,angle,zoom])=>({id,a:halls.find(h=>h.names.includes(name)),label,angle,zoom}));
const modelURL=id=>atlas[id]?'./hall-'+encodeURIComponent(id)+'.html':'./'+id+'.html';
for(const a of halls)if(a.model&&atlas[a.model]){
 const {title,angle,foot,n,w,d}=atlas[a.model];
 landmarks.push({a,id:a.model,label:title,angle:foot?0:angle,zoom:18.55-Math.log2(Math.max(28,n*3.5,w,d,foot?.h||0)/36)})
}
const tcRegions=['南區','北區','西區','中區'],tones=['#ff9184','#8cbaff','#71d4af','#ee9cdd'];
function hallTitle(h){const n=h.number,u='零一二三四五六七八九';return (n<10?u[n]:(n>=20?'二':'')+'十'+(u[n%10]==='零'?'':u[n%10]))+'會所'}
function groupText(h){return [h.region,h.region.replace('區','大區'),h.careZone+'照顧區',h.name,hallTitle(h),h.districts].join(' ')}
function groupsOf(a){return tcGroups.filter(g=>g.venueIds.includes(a.tc))}
function renderCatalog(){
 const box=$('choices'),query=$('findModel').value.trim().replaceAll('臺','台'),region=$('region17').value;
 box.replaceChildren();const ids=new Set();let total=0;
 function item(loc){
 const b=document.createElement('button');b.textContent=(visits[loc.a.id]?'✦ ':'')+loc.label;
 b.onclick=()=>{$('catalog').close();if(legacyNoLocation(loc.a))location.href=modelURL(loc.id);else visitModel(loc)};
 let sub=document.createElement('small');sub.textContent=loc.a.addr[0];b.append(sub);box.append(b)
 }
 function heading(t,color){let h=document.createElement('h3');h.textContent=t;h.style.color=color;box.append(h)}
 for(const [i,r] of tcRegions.entries()){
 if(region&&region!==r)continue;
 let first=true;
 for(const h of tcGroups.filter(h=>h.region===r)){
 const places=h.venueIds.map(id=>landmarks.find(l=>l.a.tc===id));
 if(![groupText(h),...places.map(p=>p.label+p.a.addr.join(''))].join(' ').replaceAll('臺','台').includes(query))continue;
 if(first){heading(r.replace('區','大區'),tones[i]);first=false}
 total++;const title=document.createElement('div');title.className='hallGroup';title.textContent=hallTitle(h)+' · '+h.careZone+'照顧區';box.append(title);
 const districts=document.createElement('small');districts.textContent=h.districts.replace(/復興1/g,'復興一').replace(/復興2/g,'復興二');box.append(districts);
 for(const loc of places){ids.add(loc.id);item(loc)}
 }}
 $('stats17').textContent='臺中 · '+total+' 個會所 ／ '+ids.size+' 處聚會地點';
 if(!region||region==='other'){
 const others=landmarks.filter(p=>!p.a.tc&&(p.label+p.a.addr.join('')+p.a.names.join('')).replaceAll('臺','台').includes(query));
 if(region==='other')$('stats17').textContent=others.length+' 處定位點';
 if(others.length){heading('其他縣市','#ffd989');others.forEach(item)}
 if('草屯富林美地會所'.includes(query)){
 const link=document.createElement('a');link.href=modelURL('fulin');link.textContent='草屯富林美地會所 · 概念預覽（新址待核）';box.append(link)
 }
 }
 box.scrollTop=0
}
let previewHall=null,projection,renderHall,loadingHall=false;
function installModels(){
 m.addLayer({id:'hall-projection',type:'custom',renderingMode:'3d',render(gl,data){projection=data.defaultProjectionData.mainMatrix}});
 $('models').onclick=()=>{endPilot();cancel();renderCatalog();$('catalog').showModal()};
 $('tcPassport').onclick=()=>{$('panel').close();$('region17').value='';$('findModel').value='';$('models').click()};
 $('region17').onchange=renderCatalog;$('findModel').oninput=renderCatalog;
 $('exitModel').onclick=()=>{previewHall=null;cancel();paint()};
}
function visitModel(loc){
if(legacyNoLocation(loc.a)){location.href=modelURL(loc.id);return}
 cancel();previewHall=loc;const {a,id,angle,zoom}=loc;
 $('detail').href=modelURL(id);$('detail').textContent=loc.label+' · 詳看 ↗';
 m.flyTo({center:[a.x,a.y],pitch:56,bearing:-angle-18,zoom:zoom+(id==='xj'?-.60:id==='fx'?-.24:.02)+Math.min(0,Math.log2(Math.min(innerWidth/390,Math.max(.3,(innerHeight-175)/660)))),duration:2800,offset:[0,Math.min(115,innerHeight*.12)]})
}
function paintModel(w,h,z){
 const bar=$('modelBar');
 if(!projection||z<15.8){bar.hidden=true;return}
 const loc=(previewHall?[previewHall,...landmarks]:landmarks).find(({a})=>{if(legacyNoLocation(a)||!visits[a.id]&&previewHall?.a!==a)return false;const p=m.project([a.x,a.y]);return p.x>=-60&&p.x<w+60&&p.y>=-40&&p.y<h+100});
 if(!loc){bar.hidden=true;return}
 if(!renderHall){
 if(!loadingHall){loadingHall=true;import('./overlay18.js?v=30').then(module=>{renderHall=module.renderModel;m.triggerRepaint()}).catch(()=>{ tip('模型載入失敗，請連網後重試')})}
 return
 }
 const {id,a,angle}=loc;
 const pos=maplibregl.MercatorCoordinate.fromLngLat([a.x,a.y],m.queryTerrainElevation([a.x,a.y])||0);
 const el=renderHall(id,projection,pos,pos.meterInMercatorCoordinateUnits(),angle,w,h,()=>m.triggerRepaint());
 if(!el)return;
 pen.drawImage(el,0,0);bar.hidden=previewHall!==loc;
 if(!bar.hidden)$('modelState').textContent=visits[a.id]?'已點亮 · 外觀推估':'模型預覽 · 尚未點亮';
 return a
}
let clusters=[];function paint(){
if(mode!==1||!ready)return;
const w=$('map').clientWidth,h=$('map').clientHeight;
if(fog.width!==w||fog.height!==h){fog.width=w;fog.height=h}
pen.clearRect(0,0,w,h);pen.fillStyle='rgba(0,4,12,'+(0.48+0.52*Math.min(1,Math.max(0,(m.getZoom()-7)/2)))+')';pen.fillRect(0,0,w,h);
let z=m.getZoom(),lit=[];
for(let a of halls){if(legacyNoLocation(a))continue;
let {x,y}=m.project([a.x,a.y]),r=Math.max(23,1000*512*2**z/(40075017*Math.cos(a.y*rad)));
if(x< -r||y< -r||x>w+r||y>h+r)continue;if(visits[a.id]){lit.push([x,y,a]);let g=pen.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'black');g.addColorStop(.34,'black');g.addColorStop(1,'transparent');pen.globalCompositeOperation='destination-out';pen.fillStyle=g;pen.fillRect(x-r,y-r,r*2,r*2);pen.globalCompositeOperation='source-over'}
else if(x>=0&&x<w&&y>=0&&y<h){pen.fillStyle='#7690a6';pen.beginPath();pen.arc(x,y,z>10?3:1.2,0,7);pen.fill()}
}
if(z<10){let shade=pen.createRadialGradient(w*.52,h*.48,0,w*.52,h*.48,Math.max(w,h)*.68);shade.addColorStop(.35,'transparent');shade.addColorStop(1,'rgba(0,6,18,.60)');pen.fillStyle=shade;pen.fillRect(0,0,w,h)}
if(m.getPitch()>20){let haze=pen.createLinearGradient(0,0,0,h*.44);haze.addColorStop(0,'rgba(160,202,215,'+Math.min(.35,m.getPitch()/180)+')');haze.addColorStop(1,'transparent');pen.fillStyle=haze;pen.fillRect(0,0,w,h*.44)}
const activeModel=paintModel(w,h,z);clusters=[];
for(let [x,y,a] of lit){
if(a===activeModel&&z>=17)y=Math.max(60,y-Math.min(h*.27,150));
if(x< -35||x>w+35||y< -35||y>h+35)continue;
let c=clusters.find(k=>Math.hypot(k.x-x,k.y-y)<36);
if(c)c.members.push(a);else clusters.push({x,y,members:[a]})
}
for(const {x,y,members} of clusters){pen.save();pen.translate(x,y);
let phase=1;
if(ignition&&members.some(a=>a.id===ignition.id)){
 phase=Math.min(1,Math.max(0,(performance.now()-ignition.start)/2300));
 pen.save();pen.lineWidth=2;pen.strokeStyle='#ffdb82';
 for(let delay of [0,.2]){let t=(phase-delay)/(1-delay);if(t<0)continue;pen.globalAlpha=(1-t)**2;pen.beginPath();pen.ellipse(0,0,20+145*t,10+72*t,0,0,Math.PI*2);pen.stroke()}
 pen.fillStyle='#fff0ad';
 for(let i=0;i<28;i++){const t=(phase-i%7*.045)/.68;if(t<0||t>1)continue;pen.globalAlpha=Math.sin(t*Math.PI);pen.beginPath();pen.arc(Math.sin(i*2.4)*(18+t*55),-t*(95+i%6*18),1+i%3*.5,0,Math.PI*2);pen.fill()}
 pen.restore()
}
let scale=Math.min(1,.65+Math.max(0,z-7)*.05);pen.scale(scale,scale);const halo=pen.createRadialGradient(0,0,5,0,0,60);
halo.addColorStop(0,'rgba(255,226,138,.78)');halo.addColorStop(.35,'rgba(255,186,64,.34)');halo.addColorStop(1,'rgba(255,164,40,0)');
pen.fillStyle=halo;pen.fillRect(-60,-60,120,120);if(z>=15&&members.length===1){lamp3d(z,phase);pen.restore();continue}pen.shadowColor='#ffd155';pen.shadowBlur=14;pen.fillStyle='#ffcb6a';pen.beginPath();pen.arc(0,0,17,0,7);pen.fill();pen.beginPath();pen.arc(0,0,16,0,7);pen.clip();if(members.length>1){pen.shadowBlur=0;pen.fillStyle='#ffda87';pen.fillRect(-16,-16,32,32);pen.fillStyle='#16243a';pen.textAlign='center';pen.textBaseline='middle';pen.font='bold 18px system-ui';pen.fillText(members.length,0,0)}else if(icon.complete&&icon.naturalWidth)pen.drawImage($('lamp'),-18,-18,36,36);pen.restore()}
}
const icon=new Image();icon.id='lamp';icon.hidden=true;document.body.append(icon);icon.onload=paint;icon.src='192.png';
function journey(){const byId=new Map(halls.map(h=>[h.id,h]));return Object.keys(visits).filter(k=>visits[k]&&byId.has(k)).map(k=>byId.get(k))}
$('replay').onclick=()=>{if(!ready)return;$('panel').close();endPilot();tour()};
function achievements(){
 const n=journey().length,box=$('awards');box.replaceChildren();
 const goals=[[1,'初次點燈'],[3,'三處足跡'],[7,'七處點燈'],[12,'十二處探訪'],[30,'三十處同行'],[60,'六十處探訪'],[100,'百處足跡'],[200,'兩百處足跡'],[halls.length,'全臺點亮']];
 for(const [goal,title] of goals){
 if(n<goal){box.append('再探訪 '+(goal-n)+' 處可獲得「'+title+'」');break}
 const badge=document.createElement('span');badge.textContent='✦ '+title;box.append(badge)
 }
}
function summary(){achievements();$('replay').hidden=!journey().length;$('replay').disabled=!ready;let n=halls.filter(a=>visits[a.id]).length;$('hint').textContent=n+' / '+halls.length+' 已點亮';$('count').textContent='臺灣 · '+n+' / '+halls.length+' 個定位點';$('bar').max=halls.length;$('bar').value=n}
let sortNear=false;
$('nearby').onclick=()=>{sortNear=!sortNear;list()};
function list(){
$('nearby').disabled=!ready;
$('nearby').setAttribute('aria-pressed',String(sortNear));
$('nearby').textContent=sortNear?'距地圖中心 ↑ · 取消排序':'依地圖中心排序';
let rows=only?journey().reverse():halls.slice(),dist=new Map();
if(sortNear&&ready){
const c=m.getCenter();
for(const a of rows)dist.set(a,distance({x:c.lng,y:c.lat},a));
rows.sort((a,b)=>dist.get(a)-dist.get(b))
}
let box=$('list');box.replaceChildren();const norm=s=>s.replaceAll('臺','台').replace(/台北(市召會)?(60|6|3)會所/g,(_,c,n)=>'台北市召會'+({60:'六十',6:'六',3:'三'})[n]+'會所').replaceAll('巿','市').trim();
for(let a of rows.filter(a=>(!only||visits[a.id])&&norm([...a.names,...a.addr,...groupsOf(a).map(groupText),landmarks.find(l=>l.a===a)?.label||''].join(' ')).includes(norm($('q').value)))){
let row=document.createElement('article'),info=document.createElement('small'),nav=document.createElement('a'),fly=document.createElement('button');
row.textContent=(visits[a.id]?'✦ ':'○ ')+a.names.join('、');let d=legacyNoLocation(a)?null:dist.get(a);info.textContent=(d==null?'':'距地圖中心 '+(d<1000?Math.round(d)+' 公尺':(d/1000).toFixed(1)+' 公里')+' · ')+a.addr.join('／')+(visits[a.id]?' · '+visits[a.id]:'');const allowed=legacyHallActionAllowed(a);nav.href=allowed?'https://www.google.com/maps/dir/?api=1&destination='+a.y+','+a.x:'https://www.google.com/maps/search/?api=1&query='+a.y+','+a.x;nav.textContent=allowed?'導航 ↗':'實景參考位置 ↗';if(!allowed)info.textContent+=' · 現行聚會地址待核，暫停新打卡';nav.target='_blank';nav.rel='noopener';fly.textContent=visits[a.id]?'飛往燈臺':'查看位置';fly.disabled=!ready;fly.onclick=()=>{$('panel').close();go(a.x,a.y,16,48);if(!allowed)tip('現行聚會地址待核，僅供實景參考',5200);else if(!visits[a.id])tip('尚未點亮 · 登入後到會所定位打卡',5200)};if(a.tc)info.textContent=groupsOf(a).map(h=>h.region.replace('區','大區')+' · '+hallTitle(h)+' · '+h.careZone+'照顧區').join('／')+' ｜ '+info.textContent;if(legacyNoLocation(a)){const link=document.createElement('a');link.href=modelURL(a.model);link.textContent='場址查核資料 ↗';row.append(info,link)}else row.append(info,fly,nav);
const locationModel=landmarks.find(l=>l.a===a);
if(locationModel&&!legacyNoLocation(a)){const model=document.createElement('a');model.href=modelURL(locationModel.id);model.textContent='3D 外觀推估';row.append(model);fly.textContent='飛往模型';fly.onclick=()=>{$('panel').close();visitModel(locationModel)}}
if(visits[a.id]&&!legacyNoLocation(a)){
 const orbit=document.createElement('button'),street=document.createElement('a');
 orbit.textContent='環繞';orbit.disabled=!ready;orbit.onclick=()=>orbitHall(a);
 street.textContent='附近街景 ↗';street.target='_blank';street.rel='noopener noreferrer';
 street.href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+encodeURIComponent(a.y+','+a.x);
 street.title='開啟 Google 地圖，傳送此據點座標。附近可能沒有街景。';
 row.append(orbit,street)
}
box.append(row)}
if(!box.children.length)box.textContent='沒有符合的據點';box.scrollTop=0}
$('book').onclick=()=>{endPilot();cancel();summary();list();$('panel').showModal()};$('filter').onclick=()=>{only=!only;$('filter').textContent=only?'顯示全部':'僅看已點亮';list()};$('q').oninput=list;
let session=0;function stop(){session++;pending=null;clearTimeout(timeout);if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;first=last=null;$('start').disabled=false}
function report(msg){$('elapsed').value=msg.startsWith('✦')?10:last&&first!==null?(last.t-first)/1000:0;$('result').textContent=msg}
async function sample(p){
if(!verified||watch===null||!$('check').open)return;
let {longitude:x,latitude:y,accuracy}=p.coords,t=p.timestamp;
if(![x,y,accuracy,t].every(Number.isFinite)||accuracy<0||accuracy>40||t>Date.now()+1000||Date.now()-t>5000){first=last=null;return report('定位精度不足，請稍候')}
let a,d=Infinity,second=Infinity;
let blocked=Infinity;for(let b of halls){let v=distance({x,y},b);if(!legacyHallActionAllowed(b)){blocked=Math.min(blocked,v);continue}if(v<d){second=d;d=v;a=b}else if(v<second)second=v}
if(blocked<=80&&blocked<=d){first=last=null;pending=null;return report('現行聚會地址待核，暫停在此打卡')}
if(d<=80&&(d+accuracy>80||second-d<=2*accuracy)){first=last=null;return report('定位範圍跨越打卡邊界或鄰近會所，請在安全處等候定位更準確')}
let label=a.names[0]+' · '+Math.round(d)+' 公尺';
if(d>80){first=last=null;return report(label+'，尚未抵達')}

if(last&&t<=last.t)return;if(!last||last.id!==a.id||t-last.t>5000||t<last.t)first=t;
last={id:a.id,t};
if(!pending||pending.first!==first||pending.hall!==a.id){
 const task=pending={first,hall:a.id,account:account.id,since:performance.now()};
 report(label+' · 請停留 10 秒');
 try{
 const result=await call(api,{action:'begin',account:task.account,hall:a.id});
 if(task===pending){task.ticket=result.ticket;task.since=performance.now()}
 }catch{if(task===pending){stop();report('帳號驗證失敗，請連網重試');syncAccount()}}
 return
}
if(!pending.ticket)return;
const elapsed=Math.min(t-first,performance.now()-pending.since);
if(elapsed<10000)return report(label+' · 請停留 '+Math.ceil((10000-elapsed)/1000)+' 秒');
if(!legacyHallActionAllowed(a)){stop();return report('現行聚會地址待核，暫停在此打卡')}
const record=pending;stop();const accepted=session;$('start').disabled=true;report('正在儲存足跡…');
let next,grant;
try{
 const result=await call(api,{action:'finish',account:record.account,hall:a.id,ticket:record.ticket});
 if(accepted!==session||account?.id!==result.account)return;
 grant=result;next=result.visits;if(!next[a.id])throw Error()
}catch{if(accepted===session){$('start').disabled=false;report('未確認儲存，請重新同步後再試');syncAccount()}return}
const previous=!!visits[a.id]
visits=next;summary();paint();report(previous?'✦ 再次到訪 '+a.names[0]:'✦ 已點亮 '+a.names.join('、'));
$('start').hidden=true;$('reveal').hidden=false;
if(grant.spins){
 storeLoot(grant)
 const btn=$('lootOpen')
 const collected=lootRows.some(row=>row.hall===a.id&&row.day===grant.today)
 btn.hidden=false;btn.textContent=collected?'查看今日圖卡':'刷動金燈臺'
 btn.onclick=()=>openSpin(a,grant)
 btn.click()
}
$('reveal').onclick=()=>{
 $('check').close();cancel();
 if(!ready)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 m.once('moveend',()=>{if(distance({x:m.getCenter().lng,y:m.getCenter().lat},a)>80)return;
 tip('✦ '+a.names[0]+' · 第 '+journey().length+' 處',3800);if(!reduced)ignite(a)});
 m.flyTo({center:[a.x,a.y],zoom:17,pitch:52,bearing:-18,duration:reduced?0:2200})
}}
$('gps').onclick=()=>{$('lootOpen').hidden=true;$('lootOpen').onclick=null;if(!verified)return authBox();$('start').hidden=false;$('reveal').hidden=true;endPilot();cancel();report('');$('check').showModal()};$('check').onclose=stop;
$('start').onclick=()=>{if(!verified)return;if(!isSecureContext||!navigator.geolocation)return report('請使用 HTTPS 及支援定位的瀏覽器');$('start').disabled=true;report('正在取得位置…');
let token=++session;watch=navigator.geolocation.watchPosition(p=>{if(session===token)sample(p)},e=>{if(session!==token)return;stop();report(e.code===1?'定位未授權，可在瀏覽器設定開啟':'定位失敗，請重試')},{enableHighAccuracy:true,maximumAge:0,timeout:30000});
timeout=setTimeout(()=>{if(session!==token)return;stop();report('定位逾時，請重試')},65000)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch!==null){stop();report('已暫停定位')}});
const held=new Map();let frame=0,tipTimer,lastTick;
function endPilot(){brake();m?.keyboard?.enable();$('keys').hidden=true;$('pilot').classList.remove('on');$('tip').hidden=true}
function tip(t,ms=3000){clearTimeout(tipTimer);$('tip').textContent=t;$('tip').hidden=false;tipTimer=setTimeout(()=>$('tip').hidden=true,ms)}
function bindMap(){installModels();
m.on('click',e=>{
if(mode!==1)return;
let group=clusters.find(k=>Math.hypot(k.x-e.point.x,k.y-e.point.y)<18);
if(group&&group.members.length>1){cancel();m.flyTo({center:[group.members[0].x,group.members[0].y],zoom:Math.min(19,m.getZoom()+3),duration:1500});return}
let near=(group?group.members:halls).map(a=>{let p=m.project([a.x,a.y]);return {a,d:Math.hypot(p.x-e.point.x,p.y-e.point.y)}}).sort((a,b)=>a.d-b.d)[0];
if(near.d>20)return;
if(!group&&m.getZoom()<11){go(near.a.x,near.a.y,12,30);return}
only=false;$('filter').textContent='僅看已點亮';$('q').value=near.a.names[0];$('book').click()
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
let account=null,revision=0,verified=false,credentials={},pending=null;
const api='/api/lampstand/visits';
async function call(url,body){
 const resp=await fetch(url,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000),...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
 if(!resp.ok)throw Error(String(resp.status));return resp.json()
}
function drawAccount(){
 $('who').textContent=account?'我的帳號':'登入';
 $('person').textContent=account?(account.displayName||'聖經之旅帳號'):'登入聖經之旅';
 $('out').hidden=!account;
 for(const p of ['google','line']){
 const b=$(p),linked=account?.identities?.some(i=>i.provider===p)||account?.provider===p;
 b.disabled=!!linked||credentials[p]===false;
 b.textContent=(linked?'已綁定 ':account?'綁定 ':'使用 ')+(p==='line'?'LINE':'Google')+(account?'':' 登入');
 b.onclick=()=>{location.href='/api/auth/'+p+'/start?next=%2Flampstand%2F'+(account?'&mode=link':'')}
 }
 summary();paint();if($('panel').open)list()
}
let lootRows=[]
function storeLoot(data){lootRows=data.spins||[]}
function openSpin(a,grant){
 if(!verified||grant.account!==account?.id)return
 LampLoot.open({a,rows:lootRows,today:grant.today,claim:async()=>{
  const data=await call(api,{action:'spin',account:grant.account,hall:a.id,ticket:grant.permit})
  if(!verified||account?.id!==data.account||!data.drop)throw Error()
  storeLoot(data);return data
 }})
}
$('lootDemo').onclick=()=>LampLoot.open({a:halls.find(h=>h.model==='donghai'),demo:true})
$('lootBook').onclick=()=>{if(!verified){$('panel').close();return authBox()} LampLoot.book(lootRows,halls)}
function erase(){
 lootRows=[];LampLoot.clear();$('lootOpen').hidden=true;$('lootOpen').onclick=null
 $('reveal').onclick=null;$('result').textContent='';stop();pending=null;verified=false;account=null;visits={};only=false;ignition=null;clusters=[];
 if($('check').open)$('check').close();$('filter').textContent='僅看已點亮';$('list').replaceChildren();if(ready){cancel();m.triggerRepaint()}drawAccount()
}
async function syncAccount(){
 const rev=++revision;
 try{
 const me=await call('/api/auth/me');if(rev!==revision)return;
 credentials=me.providers||{};
 if(!me.authenticated){if(account)erase();$('sync').textContent='Google 或 LINE 擇一登入即可。已綁定的帳號共用探訪護照。';drawAccount();return}
 if(account?.id!==me.user.id)erase();
 account=me.user;account.identities=me.identities;drawAccount();
 const data=await call(api);if(rev!==revision)return;
 if(data.account!==account.id)throw Error('changed');
 visits=data.visits;storeLoot(data);verified=true;$('sync').textContent='已同步 '+journey().length+' 處探訪足跡。綁定另一登入方式會合併兩邊的帳號與紀錄。';drawAccount();if(ready)m.triggerRepaint()
 }catch{if(rev!==revision)return;erase();$('sync').textContent='無法驗證帳號或同步，請連網後重試。'}
}
function authBox(){endPilot();cancel();if(!$('auth').open)$('auth').showModal()}
$('who').onclick=authBox;$('reloadUser').onclick=syncAccount;
$('out').onclick=async()=>{++revision;erase();try{await call('/api/auth/logout',{});await syncAccount()}catch{$('sync').textContent='登出未確認，請連網重試。'}};
window.addEventListener('pageshow',()=>syncAccount());
document.addEventListener('visibilitychange',()=>{if(document.hidden){++revision;erase()}else syncAccount()});
window.addEventListener('offline',()=>{++revision;erase();$('sync').textContent='離線中，連網登入後可查看足跡。'});
window.addEventListener('online',syncAccount);
if(new URLSearchParams(location.search).has('auth_error')){$('notice').textContent='登入或綁定未完成，請重試。';authBox();history.replaceState({},'',location.pathname)}

show(0);summary()
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();const b=document.createElement('button');b.textContent='安裝';$('welcome').append(b);b.onclick=async()=>{await event.prompt();b.remove()}});

// Match visited coordinates only to a containing footprint, never the nearest building.
function insideRing(a,ring){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [x,y]=ring[i],[u,v]=ring[j];
  if((y>a.y)!=(v>a.y)&&a.x<(u-x)*(a.y-y)/(v-y)+x)inside=!inside
 }
 return inside
}
function containsHall(a,polygon){
 return polygon.length&&insideRing(a,polygon[0])&&!polygon.slice(1).some(r=>insideRing(a,r))
}
function installHallLayer(){
 const id='visited-halls';
 m.addSource(id,{type:'geojson',data:{type:'FeatureCollection',features:[]}});
 m.addLayer({id,type:'fill-extrusion',source:id,minzoom:15,paint:{
 'fill-extrusion-height':['get','height'],'fill-extrusion-base':['get','base'],
 'fill-extrusion-color':'#ffd37e','fill-extrusion-opacity':.96}});
 let previous='';
 m.on('idle',()=>{
  const features=[];
  if(mode===1&&m.getZoom()>=15){
   const bounds=m.getBounds(),points=journey().filter(a=>!legacyNoLocation(a)&&bounds.contains([a.x,a.y]));
   if(points.length){
    const layers=['houses','buildings'].filter(k=>m.getLayer(k)&&m.getLayoutProperty(k,'visibility')!=='none');
    for(const f of layers.flatMap(k=>m.querySourceFeatures(k==='houses'?'taichung':'blocks',{sourceLayer:'building'}))){
     const g=f.geometry;
     const polys=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
     for(const polygon of polys){
      if(!points.some(a=>containsHall(a,polygon)))continue;
      const base=Math.max(0,Number(f.properties.render_min_height)||0);
      features.push({type:'Feature',geometry:{type:'Polygon',coordinates:polygon},properties:{height:Math.max(base+1,Number(f.properties.render_height)||6)+.5,base}})
     }
    }
   }
  }
  const sig=JSON.stringify(features);
  if(sig===previous)return;
  previous=sig;m.getSource(id).setData({type:'FeatureCollection',features})
 })
}

function orbitHall(a){
 if(!ready||!visits[a.id])return;
 $('panel').close();endPilot();cancel();
 const current=route,center=[a.x,a.y],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 $('tour').textContent='停止';
 let turn=0;
 function advance(){
  if(route!==current||mode!==1)return;
  if(reduced||document.hidden||turn===4){cancel();return}
  if(!turn)tip(a.names[0]+' · 拖曳地圖可停止環繞');
  turn++;
  m.once('moveend',()=>requestAnimationFrame(advance));
  m.easeTo({center,bearing:-30+90*turn,pitch:58,zoom:17.6,duration:4200,easing:t=>t})
 }
 m.once('moveend',()=>requestAnimationFrame(advance));
 m.flyTo({center,bearing:-30,zoom:17.6,pitch:58,duration:reduced?0:2600})
}
