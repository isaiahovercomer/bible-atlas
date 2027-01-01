// 自動飛行：一處一處巡過有人打卡的會所，巡完再低空繞臺灣一圈；一個都沒有就直接繞臺灣。
// 按方向鍵、拖地圖馬上改手動；按「交還自動」從現在的位置接着飛。
const Cruise=(()=>{
const RHO=1.35,V=.38,STOP=16.9,LOW=10.7,KMS=2.4,PACE=[['慢',.55],['正常',1],['快',1.9]];
// 繞島的路線（順時針：西岸往南，恆春，花東往北，宜蘭回來）
const RING=[['基隆',121.72,25.10],['臺北',121.53,25.04],['桃園',121.28,24.95],['新竹',121.00,24.78],['苗栗',120.84,24.54],['臺中',120.69,24.18],['日月潭',120.91,23.87],['南投',120.70,23.82],['雲林',120.48,23.69],['嘉義',120.47,23.48],['阿里山',120.76,23.47],['臺南',120.27,23.05],['高雄',120.36,22.66],['屏東',120.55,22.50],['恆春',120.77,22.02],['大武',120.86,22.38],['臺東',121.10,22.78],['玉里',121.31,23.33],['花蓮',121.57,23.95],['太魯閣',121.50,24.18],['南澳',121.76,24.47],['宜蘭',121.74,24.75]];
const km=(a,b)=>Math.hypot((a[0]-b[0])*101.6,(a[1]-b[1])*110.9),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),turn=d=>((d%360)+540)%360-180;
const ring=(()=>{const P=RING.map(p=>[p[1],p[2]]),n=P.length,out=[];for(let i=0;i<n;i++){const [a,b,c,d]=[P[(i+n-1)%n],P[i],P[(i+1)%n],P[(i+2)%n]],N=Math.max(4,Math.round(km(b,c)));for(let k=0;k<N;k++){const t=k/N,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);out.push([f(0),f(1)])}}let s=0;return out.map((p,i)=>{if(i)s+=km(out[i-1],p);return [p[0],p[1],s]})})(),LEN=ring[ring.length-1][2]+km(ring[ring.length-1],ring[0]);
const at=s=>{s=((s%LEN)+LEN)%LEN;let a=0,b=ring.length-1;while(a<b){const c=(a+b+1)>>1;ring[c][2]<=s?a=c:b=c-1}const p=ring[a],q=ring[(a+1)%ring.length],e=(q[2]||LEN)-p[2],k=e?(s-p[2])/e:0;return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]};
let open=false,auto=false,own=false,raf=0,token=-1,last=0,pace=1,seen=new Set(),stop=null,leg=null,phase='',clock=0,spin=0,ringS=0,ringLeft=0,ringDone=false,down=null,lastText='',haze=1,track=null,high=40,ground=null,flatten=1;
const merc=c=>[(c[0]+180)/360,(1-Math.log(Math.tan(Math.PI/4+c[1]*rad/2))/Math.PI)/2],geo=p=>[p[0]*360-180,(2*Math.atan(Math.exp((1-2*p[1])*Math.PI))-Math.PI/2)/rad];
const here=()=>{const c=m.getCenter();return [c.lng,c.lat]},span=z=>{const c=m.getContainer();return Math.max(c.clientWidth,c.clientHeight)/(512*2**z)};
// 兩點之間的飛法：遠就升高、近就貼着飛，畫面移動的快慢始終一樣（van Wijk & Nuij 2003）
function path(to,zoom){const a=merc(here()),b=merc(to),w0=span(m.getZoom()),w1=span(zoom),u=Math.hypot(b[0]-a[0],b[1]-a[1]),r2=RHO*RHO;
 if(u<w0*1e-4){const k=Math.log(w1/w0),S=Math.abs(k)/RHO;return {S,to,u:0,at:s=>[b,S?w0*Math.exp(k*s/S):w1]}}
 const r=(w,g)=>-Math.asinh((w1*w1-w0*w0+g*r2*r2*u*u)/(2*w*r2*u)),r0=r(w0,1),r1=r(w1,-1),S=(r1-r0)/RHO;
 return {S,to,u:u/w0,head:Math.atan2((to[0]-here()[0])*Math.cos(to[1]*rad),to[1]-here()[1])/rad,at:s=>{const f=clamp(w0*(Math.cosh(r0)*Math.tanh(RHO*s+r0)-Math.sinh(r0))/r2/u,0,1);return [[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],w0*Math.cosh(r0)/Math.cosh(RHO*s+r0)]}}}
const spots=()=>own?journey().filter(a=>!MODEL[a.id]?.noLocation):mappedHalls.filter(a=>visits[a.id]||(Social.S.on&&(Social.of(a.id)||{}).v>0));
// 路線：把道路的折線磨圓、每四公尺一點，轉彎才順
const met=(a,b)=>Math.hypot((a[0]-b[0])*111320*Math.cos(a[1]*rad),(a[1]-b[1])*110574);
function smooth(L){let P=L.filter((p,i)=>!i||met(p,L[i-1])>.5);for(let n=0;n<3;n++){const Q=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],k=Math.min(.25,14/Math.max(1,met(a,b)));Q.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],[b[0]-(b[0]-a[0])*k,b[1]-(b[1]-a[1])*k])}Q.push(P[P.length-1]);P=Q}let s=0;const out=[];P.forEach((p,i)=>{if(i){const d=met(P[i-1],p);if(d<.05)return;s+=d}out.push([p[0],p[1],s])});return {P:out,len:s,s:0}}
function along(s){const P=track.P;s=clamp(s,0,track.len);let a=0,b=P.length-1;while(a<b){const c=(a+b+1)>>1;P[c][2]<=s?a=c:b=c-1}const p=P[a],q=P[Math.min(a+1,P.length-1)],k=q[2]>p[2]?(s-p[2])/(q[2]-p[2]):0;return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]}
const aim=(p,q)=>Math.atan2((q[0]-p[0])*Math.cos(p[1]*rad),q[1]-p[1])/rad,ahead=(p,b,d)=>[p[0]+d*Math.sin(b*rad)/(111320*Math.cos(p[1]*rad)),p[1]+d*Math.cos(b*rad)/110574],tilt=h=>clamp(82-Math.sqrt(h)*1.35,58,79),pace_=()=>[.55,1,2.4][pace]*(9+high*.32);
// 鏡頭放在路的上方 h 公尺、朝路的前方看；換算成地圖要的中心、縮放
function pose(p,b,h){const t=tilt(h)*rad,d=h*Math.tan(t),c=ahead(p,b,d),g=m.queryTerrainElevation(p),e=m.queryTerrainElevation(c),dz=clamp(h+((g??0)-(e??0)),h*.55,h*2.2),D=Math.hypot(d,dz),f=m.getContainer().clientHeight*1.5;return {center:c,pitch:clamp(Math.atan2(d,dz)/rad,40,80),bearing:b,zoom:clamp(Math.log2(f*40075017*Math.cos(c[1]*rad)/(512*D)),12,20.8),at:p,h}}
// 鏡頭很平的時候，引擎排路名會出錯（MapLibre 5.6.1），先把字收起來
let words=true;function names(on){if(on===words)return;words=on;for(const l of ['streetnames','towns'])if(m.getLayer(l))m.setLayoutProperty(l,'visibility',on?'visible':'none')}
function limits(on){if(!on)names(true);document.querySelector('main').classList.toggle('low',on);m.setMaxPitch(on?80:72);m.setMaxZoom(on?21:19)}
function next(){stop=null;leg=null;clock=0;if(track){phase='street';limits(true);track.from={c:here(),z:m.getZoom(),p:m.getPitch(),b:m.getBearing()};track.b=aim(along(track.s),along(track.s+30));return}const all=spots(),left=all.filter(a=>!seen.has(a.id));
 if(left.length){const c=here();stop=own?left[0]:left.reduce((p,a)=>km(c,[a.x,a.y])<km(c,[p.x,p.y])?a:p);for(const a of left)if(km([a.x,a.y],[stop.x,stop.y])<.03)seen.add(a.id);phase='go';leg=path([stop.x,stop.y],STOP);leg.s=0;return}
 if(!ringDone){if(!(ringLeft>0)){ringLeft=LEN;const c=here();ringS=ring.reduce((p,q)=>km(c,q)<km(c,p)?q:p)[2]}phase='join';leg=path(at(ringS),LOW);leg.s=0;return}
 seen.clear();ringDone=false;ringLeft=0;if(all.length||!own)return next();own=false;next()}
function name(){const p=here();return RING.reduce((a,b)=>km(p,[a[1],a[2]])<km(p,[b[1],b[2]])?a:b)[0]}
function say(){const all=spots(),n=all.filter(a=>seen.has(a.id)).length,h=stop&&Social.S.on&&Social.of(stop.id);
 const t=!auto?'手動飛行中':phase==='street'?track.title:phase==='go'?'前往 '+stop.names[0]:phase==='stay'?stop.names[0]:phase==='join'?'去繞臺灣一圈':'繞臺灣一圈・'+name();
 const s=!auto?'按「交還自動」，從這裏接着飛':phase==='street'?`離地 ${high} 公尺・還有 ${track.len-track.s>950?((track.len-track.s)/1000).toFixed(1)+' 公里':Math.round((track.len-track.s)/10)*10+' 公尺'}・約 ${Math.max(1,Math.round((track.len-track.s)/pace_()/60))} 分鐘`:stop?`第 ${Math.max(1,n)} 處，共 ${all.length} 處`+(phase==='stay'&&h?`・打卡 ${h.v} 次・禱告 ${h.p} 次`:''):phase==='join'?'低空慢慢看過全島':phase==='ring'?`已飛 ${Math.round((1-ringLeft/LEN)*100)}%`:'';
 if(t+s===lastText)return;lastText=t+s;$('fly-t').textContent=t;$('fly-s').textContent=s}
function draw(){lastText='';$('flight').hidden=!open;document.querySelector('main').classList.toggle('flying',open);$('pilot').lastChild.textContent=open?'結束':'飛行';$('hand').textContent=auto?'我來飛':'交還自動';$('hand').classList.toggle('gold',!auto);$('skip').hidden=!auto||!!track;$('high').hidden=!track;$('stop-r').hidden=!track;$('keys').classList.toggle('idle',auto);say()}
function tick(t){if(!auto)return;if(route!==token||mode!==1||!ready)return manual();
 const dt=clamp(t-last,0,120)/1000;last=t;raf=requestAnimationFrame(tick);if(down||document.querySelector('dialog[open]'))return;
 haze+=((phase==='street'?0:phase==='ring'?.42:1)-haze)*Math.min(1,dt*.5);const k=PACE[pace][1],z=m.getZoom(),B=m.getBearing();clock+=dt;if(phase==='street'){street(dt);say();return}let c,zoom=z,want=0,pitch=phase==='ring'?64:clamp(48+(z-9)*1.8,36,60);
 if(leg){const v=V*k*Math.min(1,.06+clock/1.8,.05+(leg.S-leg.s)/(V*1.1));leg.s+=v*dt;const end=leg.s>=leg.S-.002,[p,w]=leg.at(Math.min(leg.s,leg.S)),box=m.getContainer();c=end?leg.to:geo(p);zoom=Math.log2(Math.max(box.clientWidth,box.clientHeight)/(512*w));
  if(leg.u>1.2)want=clamp(turn(leg.head-B)*.7,-24,24);
  if(end){leg=null;clock=0;if(phase==='go'){phase='stay';seen.add(stop.id)}else phase='ring'}}
 else if(phase==='stay'){c=[stop.x,stop.y];zoom=STOP;want=10;if(clock*k>9.5)next();if(!stop||leg)c=here(),zoom=z}
 else{const v=KMS*k*Math.min(1,.1+clock/2);ringS+=v*dt;ringLeft-=v*dt;c=at(ringS);zoom=z+(LOW-z)*Math.min(1,dt);const f=at(ringS+7);want=clamp(turn(Math.atan2((f[0]-c[0])*Math.cos(c[1]*rad),f[1]-c[1])/rad-B)*.5,-16,16);if(ringLeft<=0){ringDone=true;next()}}
 spin+=(want-spin)*Math.min(1,dt*1.6);m.jumpTo({center:c,zoom:clamp(zoom,0,19),bearing:B+spin*dt,pitch:m.getPitch()+(pitch-m.getPitch())*(1-Math.exp(-dt*.9))});say()}
// 先從現在的地方飛過去降到路上（約三秒），再沿路走；到終點拉高停住
function street(dt){const T=track,p=along(T.s),q=along(T.s+16+high*.7);let want=turn((met(p,q)>1?aim(p,q):T.b)-T.b);T.v=(T.v||0)+(clamp(want*1.7,-75,75)-(T.v||0))*Math.min(1,dt*3.2);T.b+=T.v*dt;const o=pose(p,T.b,high);names(o.pitch<64);
 if(T.from){const far=met(T.from.c,o.center),L=far>4000?5.5:3.2,k=Math.min(1,clock/L),e=k*k*(3-2*k),lift=Math.min(o.zoom,T.from.z)-Math.log2(Math.max(1,far/900)),mid=Math.sin(Math.PI*e)*Math.max(0,Math.min(o.zoom,T.from.z)-Math.max(6,Math.min(lift,T.from.z)));const w=T.from.z>o.zoom?e:e**1.6;m.jumpTo({center:[T.from.c[0]+(o.center[0]-T.from.c[0])*e,T.from.c[1]+(o.center[1]-T.from.c[1])*e],zoom:T.from.z+(o.zoom-T.from.z)*w-mid,pitch:T.from.p+(o.pitch-T.from.p)*e,bearing:T.from.b+turn(T.b-T.from.b)*e});if(k>=1){T.from=null;clock=0}return}
 T.s+=pace_()*Math.min(1,.15+clock/2.5,.2+(T.len-T.s)/40)*dt;
 // 縮放和俯仰慢慢跟，地形圖晚到時才不會跳
 const z=m.getZoom(),a=m.getPitch(),r=1-Math.exp(-dt*4);m.jumpTo({center:o.center,bearing:T.b,zoom:z+(o.zoom-z)*r,pitch:a+(o.pitch-a)*r});
 if(T.s>=T.len-1.5){const e=T.end;leave();auto=false;token=-1;m.jumpTo({pitch:Math.min(66,m.getPitch())});draw();route++;tip(e?'到了：'+e:'路線飛完了');m.easeTo({center:here(),zoom:17,pitch:58,duration:2600})}}
function leave(){if(!track)return;track=null;limits(false)}
function begin(){if(!ready||mode!==1)return;if(!open)beginFlight();brake();cancel();token=route;auto=true;spin=0;last=performance.now();next();draw();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function manual(){if(!auto)return;auto=false;cancelAnimationFrame(raf);
 // 還沒飛到就被接手的那一處，交還以後再去
 if(stop&&phase==='go')for(const a of mappedHalls)if(km([a.x,a.y],[stop.x,stop.y])<.03)seen.delete(a.id);draw()}
$('hand').onclick=()=>auto?(cancel(),manual()):begin();
$('skip').onclick=()=>{if(!auto)return;if(stop)seen.add(stop.id);else{ringDone=true;ringLeft=0}next();say()};
$('pace').onclick=()=>{pace=(pace+1)%3;$('pace').textContent='速度：'+PACE[pace][0]};
return {begin,manual,show(){open=true;draw()},close(){if(!open)return;manual();open=false;haze=1;leave();draw()},
 fly(line,title,end){track=null;track=smooth(line);track.title=title;track.end=end;begin()},height(h){high=h;lastText='';if(open)say()},drop(){leave();cancel();manual();next();begin()},
 own(){leave();own=true;seen.clear();ringDone=true;begin()},all(){leave();if(own){own=false;seen.clear();ringDone=false}begin()},
 // 手指按住地圖時先停着等：拖了就是手動，只是點一下（看會所）就繼續
 bind(){const el=m.getContainer(),up=()=>{down=null;last=performance.now()};el.addEventListener('pointerdown',e=>{if(!auto)return;if(down||e.target.closest('.maplibregl-ctrl')){cancel();manual();down=null;return}down=[e.clientX,e.clientY]},true);
  addEventListener('pointermove',e=>{if(auto&&down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>6){manual();route++}},true);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);el.addEventListener('wheel',()=>{if(auto){cancel();manual()}},{capture:true,passive:true})},
 get haze(){return haze},get low(){return !!track&&(phase==='street')},get track(){return track},get S(){return {open,auto,own,phase,stop,seen:seen.size,ringLeft,ringDone,pace}}}})();
