import * as T from '../vendor/three/three.module.min.js'
import {wuqi} from './wuqi-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=wuqi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.40,.04,[.0,4.8,2.1],9.7,14.5,'2024年9月｜白豎磚三層、綠色玻璃棚、神愛世人橫牌與東側褪色直招。'],
['entry',-.11,.02,[0,2.15,4.6],7.9,8.0,'25號門牌、寬窄銀色鐵捲門、綠色弧棚及水泥斜坡。'],
['east-sign',-1.21,.03,[2.56,5.21,5.88],4.3,7.0,'2024年9月東側：上方白底紅字褪色較重、下方紅底白字梧棲會所。'],
['historic-west',1.16,.04,[2.60,5.21,5.88],4.3,7,'2019年4月西面：原紅白色、台中市召會／梧棲會所及頂端花飾。'],
['greenhouse',-.58,.09,[.0,5.60,3.35],7.7,8.9,'二樓綠色拱形透明棚、銀綠窗框、藍灰窗台與側窗。'],
['upper',-.14,.12,[0,7.55,.65],7.8,8.5,'三可見層、細白豎磚、奶白古典欄杆、拱形小窗與藍灰窗台。'],
['context',-.16,.04,[2.75,4.8,2.0],24.8,13.5,'25號位於23（左）、27和29（右）之間；鄰戶及白門權屬不推定為會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('wq-neighbor-context').visible=i===6;hall.getObjectByName('wq-historic-west-sign').visible=i===3;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
