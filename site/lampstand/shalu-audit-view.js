import * as T from '../vendor/three/three.module.min.js'
import {shalu} from './shalu-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=shalu(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.035,[-.1,11.5,1.0],18.3,34,'2026年1月正面與2024年9月東側實景，灰褐磁磚、高塔雙面白字招牌。'],
['entry',-.10,.01,[-3.5,2.1,6.6],8.8,7.2,'黑框玻璃門窗、203門牌、左遮棚、人行坡道與前方植栽。'],
['north-sign',-.04,.015,[-5.7,20.0,5.8],6.5,9,'北面深褐直格白字，右列台中市召會、左列沙鹿會所。'],
['east-sign',-1.28,.035,[-7.1,20.0,4.7],6.8,9.0,'東面深褐直格白字神愛世人；2024年9月及2021業主照片核對。'],
['northeast',-.70,.09,[-.1,11.5,1.0],20.5,34,'東北街角雙面招牌、兩層開孔高塔、四層陽臺、窄豎窗。'],
['west',.91,.05,[0,11.5,0],20.5,34,'西向街景呈現主樓、右側外牆；未攝入背面為簡化。'],
['context',-.38,.08,[.0,11.5,1.2],28,34,'南陽路203號與201、205鄰戶不同；鄰戶輪廓僅示意，不屬會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('slu-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
