import * as T from '../vendor/three/three.module.min.js'
import {keyuan} from './keyuan-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=keyuan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.10,.02,[-2.95,2.5,1.5],19.4,9,'2025年12月｜右側科園入口、灰綠百葉招牌；左側瑞聯天地B區停車場非會所。'],
['entry',.04,.02,[.40,2.4,1.85],8.5,7.3,'2025年12月｜中英文門楣、灰色鐵捲門、右側金褐人行門、紅綠燈與盆栽。'],
['southern',.58,.07,[-2.95,2.45,1.1],16.7,10,'2025年12月｜南側斜視，兩個不同出入口及右側白色方磚牆。'],
['parking',-.10,.01,[-6.65,2.4,1.7],9.2,7.3,'瑞聯天地B區停車場（鄰接設施，非會所）；保留獨立褐色捲門與招牌。'],
['historic-open',.03,.01,[.28,2.35,1.7],8.5,7.6,'2023年10月業主照片｜坡道開放、淺色牆面及綠色下牆、扶手、燈具；內部聚會廳未知。'],
['sign',0,.00,[.32,4.03,2.0],8.5,6.25,'中英文匾額：台中市召會科園會所 / The Church in Taichung City Ke Yuan Meeting Hall。'],
['host',.36,.05,[1.5,35.5,-5.7],24,92,'背景示意：瑞聯天地B區住商大樓約24層/B2。會所僅B1之1，塔樓輪廓及未拍攝部分推估。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ky-parking-context').visible=[0,2,3,6].includes(i);hall.getObjectByName('ky-host-context').visible=i===6;hall.getObjectByName('ky-current-shutter').visible=i!==4;hall.getObjectByName('ky-open-ramp').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
