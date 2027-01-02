import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortysix} from './taipei-fortysix.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortysix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.18,.13,[0,18.8,1.3],32,50,'121號12層混合宿主；紅字會所牌位於二樓窗上方，現行通訊錄2樓。'],
['entry',.02,.02,[2.3,2.40,8.8],14.5,5.2,'一樓MJ餐酒館及右鄰119半圓公共入口，均不是已核定會所入口；實際上樓通道未核。'],
['floor',.01,.01,[0,4.6,8.7],11.8,6.1,'現行官方2樓窗及其上方會所牌；舊名錄仍列3樓，實際戶界未核。'],
['sign',.01,.02,[.13,6.75,9.3],8.4,4.1,'米白底紅字台北市召會／第四十六聚會所；左圓形標示意，下面黑色LED條。'],
['upper',.22,.16,[0,23.2,7.1],14.0,30.5,'12層宿主米灰磁磚、銀框玻璃、黑花格欄杆及冷氣，上部非會所專屬。'],
['led',.03,-.02,[.13,5.84,9.4],6.9,2.6,'黑色LED條可見，文字不清，不補造經文；上方紅字招牌按街景。'],
['roof',.33,.76,[0,19.6,0],36,48,'屋面植栽可見、無辨識到宗教屋頂牌；屋面尺寸及後面仍未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t46-neighbor-context').visible=i===0||i===4;hall.getObjectByName('t46-119-arch').visible=i===1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
