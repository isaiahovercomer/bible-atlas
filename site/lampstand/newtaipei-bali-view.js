import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBali} from './newtaipei-bali.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBali(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.16,[0,9.5,2],23,31,'447巷15號六層華廈，會所一樓雙門；高層與住宅門屬公用背景。'],
['entry',-.03,.04,[-1.91,1.95,10.1],12,6.2,'雙銀色捲門、左白磚花臺、中心通知及綠色踏步，實際室內未核。'],
['name',0,.02,[-1.91,3.27,10.36],10.4,2.7,'2024白底紅字「新北市召會五十四會所」，跨雙捲門。'],
['sign',-.92,.12,[-6.52,3.25,10.15],4.0,3.8,'左側突出白底雙面紅字神愛世人，11號與15號兩側照片核對。'],
['residence',.20,.04,[4.55,1.75,10.1],6.2,4.7,'右銀色住宅公共門及信箱、灰棚、台階，不等同會所入口。'],
['cages',-.34,.13,[-1.7,10,9],13.4,14.7,'白小方磚、突出銀灰防盜鐵窗、欄杆與上部綠色棚。'],
['roof',.40,.75,[0,10,0],26,33,'灰屋面與上層淺綠棚；未辨宗教屋頂牌，精確後側待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt54-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
