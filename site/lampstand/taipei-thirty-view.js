import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirty} from './taipei-thirty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirty(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.24,.20,[0,8.2,0],22,27,'西面四排藍磚凸角窗、灰米洗石外牆；旁住宅的車庫與通路不屬會所。'],
['entry',.11,.01,[-.24,1.85,8.01],11.0,4.8,'2024年9月玻璃門、藍色圓徽、銀灰欄杆與柱燈、左雙面牌。'],
['shutter',-.10,.015,[-.30,1.85,8.01],10.8,4.8,'2025年1月銀灰捲門、綠雨罩及門前鐵欄杆。'],
['north',-1.25,.015,[-3.58,2.65,8.0],2.7,1.7,'白底紅字 台北市召會／第30、55、90聚會所 北面。'],
['south',1.25,.015,[-3.58,2.65,8.0],2.7,1.7,'白底紅字 台北市召會／第30、55、90聚會所 南面。'],
['ramp',.21,.12,[1.1,1.6,8.1],8,4.1,'右側斜坡及金色地址，綠白門牌76。'],
['roof',2.0,.45,[0,10,0],18,22,'可見五層、背側住宅帶窗及平屋頂；未確認屋頂宗教招牌及室內。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t30-neighbor-context').visible=i===0||i===6;hall.getObjectByName('t30-silver-shutter').visible=i===2;hall.getObjectByName('t30-glass-doors').visible=i!==2;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
