import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiSanhe} from './newtaipei-sanhe.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiSanhe(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.25,.18,[0,8.2,4.3],17,23.5,'12號1樓銀捲門、右雙面牌；上方共用住宅與外突白鐵籠。'],
['entry',-.03,.05,[0,1.7,7.95],9.8,4.8,'左共用銀窄門與電錶、綠12門牌，右銀捲門與不鏽鋼扶手斜坡。'],
['west',-1.18,.01,[3.14,2.85,8.66],3.05,1.85,'西面白底紅字耶穌是主。'],
['east',1.18,.01,[3.14,2.85,8.66],3.05,1.85,'東面白底紅字神愛世人。'],
['history',-.14,.035,[.75,1.80,8],8.0,4.4,'2019年1月玻璃入口開放、LED禱告聚會，現有突出牌當時未見；內部不重建。'],
['boundary',-.12,.05,[0,2.2,8],20,6.1,'左10號暗捲門、右14號紅飾及植栽陽臺均鄰房，不是會所。'],
['roof',.46,.78,[0,9.5,0],19,24,'灰屋面及金屬邊緣無可辨宗教牌；背面未知。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt51-neighbor-context').visible=i===5;hall.getObjectByName('nt51-current-silver-shutter').visible=i!==4;hall.getObjectByName('nt51-current-led-unlit').visible=i!==4;hall.getObjectByName('nt51-right-dual-sided-sign').visible=i!==4;hall.getObjectByName('nt51-2019-open-glass').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
