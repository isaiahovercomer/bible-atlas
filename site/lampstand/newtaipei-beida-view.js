import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBeida} from './newtaipei-beida.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBeida(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.25,[0,3.8,0],18.5,15.5,'國學街42號低層裙房外觀，後方住宅為另有的環境。'],
['entry',-.02,.03,[0,1.67,5.7],7.3,5.2,'真實正門、淺框玻璃門、壁燈及植栽，正面紅藍招牌。'],
['sign',-.04,.04,[0,3.37,5.5],6.0,3.5,'白底紅字新北市召會，下藍帶白字第七會所、LED燈列。'],
['blade',-1.02,.03,[-2.60,4.15,5.48],4.2,3.3,'左角藍邊白底紅字耶穌是主，另一面褪色。'],
['passage',-.81,.14,[-3.4,3.2,2.1],14.8,12.0,'北側棕石牆、共同門禁通道；未證為會所專用。'],
['context',-.47,.18,[6.0,18.8,-3.0],36.0,52.0,'低層會所與後方相連住宅環境示意；住宅不屬模型核實範圍。'],
['roof',-.44,.98,[0,6.8,0],13.5,15.0,'白色大挑簷與開放柱廊，未見會所屋頂文字。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nb7-residential-context').visible=[4,5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
