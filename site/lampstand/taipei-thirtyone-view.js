import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtyone} from './taipei-thirtyone.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtyone(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.16,.23,[-.7,2.6,1.5],24,12,'臨街B1入口、現行紅白招牌、右粉紅擋土牆和上方樹冠；共同住宅外牆未確認。'],
['entry',.03,.02,[.8,1.93,4.38],17.7,4.6,'2025年1月中段紅底白字四會所，左右神愛世人、耶穌是主；藍帶玻璃門及階梯狀玻璃磚。'],
['shutter',-.12,.025,[-4.85,1.64,4.35],4.8,3.38,'左銀灰捲門與黑信箱，用途待核；不假定為專屬車庫。'],
['north',1.52,.03,[-6.66,3.50,5.77],2.45,1.65,'白底紅字凸牌，31、56、91、92四號及聚會所，北側。'],
['south',-1.52,.03,[-6.66,3.50,5.77],2.45,1.65,'白底紅字凸牌另一面，四號同列。'],
['garage',-.54,.23,[-8.5,1.5,2.8],8.9,5.5,'左側下坡車道、粉紅側牆及擋土牆；共同通行，未核專屬。'],
['roof',.70,.65,[0,3.35,.15],23,12,'B1上方園地與樹冠來源已見，範圍及高度估計；未見屋頂宗教招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t31-neighbor-context').visible=i===0||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
