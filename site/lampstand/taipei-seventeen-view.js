import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventeen} from './taipei-seventeen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiSeventeen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.31,.18,[0,6.9,2.0],20.0,26.5,'共享四層公寓；一樓可見雙語經文、紅白分色名牌與外挑雙面直牌。'],
['entry',-.05,.02,[-3.5,2.3,8.5],8.3,4.9,'左側紅字白底中英經文、鐵門、兩部冷氣與奶白色方磚。'],
['name',.05,.02,[3.6,2.6,8.5],8.0,4.8,'右側白底紅字臺北市召會，紅底白字第十七聚會所。'],
['west',-1.08,.07,[.20,4.99,9.98],5.5,4.9,'2025年4月西面：耶穌是主。'],
['east',1.08,.07,[.20,4.99,9.98],5.5,4.9,'2025年4月東面：神愛世人。'],
['lane',-.48,.15,[0,4.6,6.9],24.0,17.8,'信義路三段147巷5弄，東方高紅磚樓及西鄰住宅不屬會所。'],
['roof',.62,.85,[0,11.0,0],25.0,25.5,'4R主體與5R屋突，屋面依建管航照近似；背面受遮擋，不臆造。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t17-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='scripture'?'entry':requested));select(Math.max(0,initial));nav.resize()
