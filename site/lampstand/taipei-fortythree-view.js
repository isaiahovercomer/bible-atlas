import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortythree} from './taipei-fortythree.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortythree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.22,.20,[0,15.6,2],39,49,'台大羅浮三棟共用宿主；B1五會所位於右前方招牌與下行入口附近。'],
['entry',.12,.84,[8.7,-.15,11.65],8.1,6.7,'右側可見下行階梯、白磚矮牆及綠色透光棚；僅重作可見段落。'],
['name',.0,.03,[2.2,1.51,12.75],10.4,2.5,'2023及2025照片：白底紅字台北市召會聚會所／第43·59·98·99·100聚會所。'],
['gate',-.07,.1,[-1.45,2.85,9.5],13.3,7.9,'黃色階梯式台大羅浮社區門、黑鐵門與上行階梯，非B1專用。'],
['west',-.84,.18,[-9,15,2],34,39,'西側白色小方磚、灰藍窗帶、低裙樓及灰色百葉。'],
['garage',.43,.20,[13,1.55,10.7],10.6,7.7,'右側獨立車道與綠燈，與會所B1行人階梯分開；右鄰19號非會所。'],
['roof',.40,.77,[0,17,-2],43,48,'兩翼灰白平屋面、屋突及植栽，無可辨宗教牌；精確棟別配置待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t43-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
