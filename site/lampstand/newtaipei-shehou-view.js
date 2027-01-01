import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiShehou} from './newtaipei-shehou.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiShehou(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.33,.22,[0,10.1,0],43,34,'37/39共用宿主外觀，3樓會所；右側福德二路及輪胎店不屬會所專用。'],
['entry',.29,.08,[7.7,6.4,7.9],17.5,13.4,'巷面紅底白字雙經文、轉角凸牌及樓下輪胎店，2019及2026相片。'],
['scripture',0,.02,[7.8,5.78,7.8],12.8,2.5,'2026年8月相片：神愛世人　耶穌是主。'],
['road',.35,.02,[14.85,7.6,7.85],5.5,7.1,'轉角雙面凸牌，白底藍徽、紅底白字新北市召會。'],
['reverse',2.61,.05,[14.85,7.6,7.85],5.5,7.1,'福德二路另一方向，紅底白字及白底藍徽。'],
['access',.01,.015,[1.05,1.7,7.8],6,4.3,'2018週訊共享通道資料；現今門形及通行細節待核，非室內模型。'],
['roof',.60,.52,[0,16,0],36,24,'白灰細磚、紅色鐵皮頂部、格柵窗；未見屋頂宗教牌，背面未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('sh-neighbor-context').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
