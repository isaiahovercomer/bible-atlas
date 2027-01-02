import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyfour} from './taipei-fortyfour.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyfour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.22,.17,[0,8.0,2.5],23,30,'紅磚五個可見層、右圓弧陽臺及灰白一樓；右角為會所入口。'],
['entry',.02,.03,[3.65,1.9,10.5],9.4,5.6,'2025年銀色捲門關閉，右綠白8號、左玻璃高窗；這是聚會所入口，不是車庫。'],
['open',.02,.03,[3.9,1.9,10.5],8.5,5.5,'2017年12月歷史照片：捲門開啟後為玻璃推拉入口、紅門墊與門檻，室內不臆造。'],
['sign',.68,.12,[7.35,3.82,9.65],3.6,3.6,'轉角淡米白底紅字神愛世人直立牌；2025兩方向及2016近照佐證。'],
['side',1.25,.12,[6.8,6.1,0],23,16,'明德路174巷北面拱窗、紅白條紋棚、灰牆冷氣與住宅公共側門。'],
['plaque',1.35,.06,[7.14,1.83,7.53],3.6,2.8,'2016年9月歷史金屬牌：臺北市教會、第44聚會所、HALL44、THE CHURCH IN TAIPEI。'],
['roof',.38,.75,[0,8.8,0],28,34,'灰平屋面、淡綠棚及圓弧欄杆；兩側未見可辨宗教屋頂招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t44-neighbor-context').visible=false;hall.getObjectByName('t44-shutter').visible=i!==2;hall.getObjectByName('t44-open-glass-entry').visible=i===2;hall.getObjectByName('t44-dated-2016-side-plaque').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
