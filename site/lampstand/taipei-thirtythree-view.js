import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtythree} from './taipei-thirtythree.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtythree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.15,.22,[-3,15,3],59,46,'共用住宅兩棟、300號正門與側巷入口；門牌和外牆依2025街景。'],
['entry',.05,.025,[5.55,2.4,8.1],7.5,6.0,'2025年白底紅字四會所實牌、銀灰格門、藍色300門牌及半開捲門。'],
['side',.05,.03,[-21.65,1.9,10],8,4.8,'轉角入口四會所實牌、綠色拱形雨罩及粉磚階梯。'],
['reverse',3.05,.05,[-21.65,3.25,4.1],7.8,2.4,'雨罩背側白牌紅字：神愛世人、耶穌是主。'],
['stairs',2.90,.55,[-22.90,.1,6.3],6.5,5.8,'階梯與扶手依可見實景建模；室內不推定。'],
['facade',.18,.12,[0,16,4],37,38,'粉灰小方磚、兩棟住宅及深色玻璃垂直帶；住宅不等於會所。'],
['roof',2.3,.6,[-3,21,0],47,37,'衛星及側後街景見屋面與水箱，未見可核實屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t33-neighbor-context').visible=i===0||i===2||i===3||i===4||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
