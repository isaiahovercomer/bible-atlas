import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentyfour} from './taipei-twentyfour.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentyfour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.34,.22,[.1,14.8,1.2],44.0,48.5,'西側粉灰階梯住宅，10R/11R/7R/5R宿主、灰褐屋面及會所雙門。'],
['entry',.06,.025,[-.12,2.0,13.86],12.1,6.7,'昌吉街95巷灰黑白字原牌、左98-1右96-1；雙深灰矩格門及灰石柱。'],
['joy',-.25,.05,[-4.4,2.22,13.0],6.7,5.0,'左側退縮玻璃門及黑字常常喜樂，旁書法框，灰褐長雨棚。'],
['name',.15,.015,[.15,2.56,14.05],8.4,4.8,'台北市召會第二十四會所白字原牌、中央法人牌與右96-1門牌。'],
['south',1.10,.08,[8.0,2.3,11.7],12.4,7.7,'西南角米黃色橫條側門；鄰棟大型車庫不屬會所，側門專用性未核。'],
['east',3.10,.15,[0,14.4,-12.2],33.0,40.0,'重慶北路東側共享粉灰住宅、退縮陽臺及商用一樓；未見會所牌。'],
['roof',.48,1.0,[0,22.0,0],42.0,37.0,'市府10R、中央11R、西北7R和5R階梯形，航照灰屋面；非完整測繪。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t24-neighbor-context').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
