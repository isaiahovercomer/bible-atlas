import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtynine} from './taipei-thirtynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtynine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", -0.28, 0.13, [0, 18.6, 1], 32, 54, "佳德大樓12層共用宿主，二樓163號登記會址。"], ["entry", 0, 0.02, [-2.7, 2.0, 7.8], 5.9, 4.8, "黑底金字佳德大樓，共用玻璃門，非會所專屬門。"], ["west", -1.37, 0.01, [9.1, 5.38, 9.02], 3.8, 4.8, "西面：白底紅字神愛世人，2025年2月實景。"], ["east", 1.31, 0.01, [9.1, 5.38, 9.02], 3.8, 4.8, "東面：白底紅字耶穌是主；末字部分遭其他招牌遮擋，近似。"], ["sign", 0.02, 0.02, [4.4, 4.8, 7.8], 11.3, 3.8, "二樓白底紅字會所橫牌，樹蔭遮擋部分字。"], ["host", 0.37, 0.18, [0, 18.6, 1], 32, 54, "灰色洗石、凹凸陽臺與鐵格窗；非會所專用整棟。"], ["roof", 0.45, 0.85, [0, 25, 0], 29, 37, "屋頂未見可辨宗教招牌，後側及確切屋面設施待核。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
