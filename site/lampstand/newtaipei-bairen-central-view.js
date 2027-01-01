import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBairenCentral} from './newtaipei-bairen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBairenCentral(true);s.add(hall);
const buttons=[...document.querySelectorAll("footer button")],views=[["outside", 0.16, 0.12, [0, 2.2, 1.1], 10.4, 5.6, "中央三街43號B1第二會址：獨立窄門與周邊入口，非整棟。"], ["entry", 0.12, 0.02, [1.42, 1.55, 1.95], 3.2, 3.7, "2024年11月入口實證，米褐條磚、紅字白牌與獨立格門。"], ["sign", 0.04, 0.02, [1.65, 2.79, 2.05], 1.65, 0.8, "新北市召會／第三十五會所 2-1小區，褪色小字近似。"], ["door", 0.03, 0.03, [1.65, 1.35, 1.85], 1.7, 2.8, "獨立銀灰窄格門、上部拱格，門內樓梯未核。"], ["garage", -0.04, 0.02, [-0.97, 1.44, 1.95], 4.9, 3.5, "左寬米灰捲門沒有會所專屬使用佐證。"], ["boundary", -0.25, 0.03, [-3.05, 1.55, 2.0], 5.1, 4.2, "左鄰45號黑色拱門與住宅不可當作會所。"], ["host", 0.25, 0.21, [0, 5.1, 0], 12, 15, "共用宿主只畫可見局部；法定樓層、屋頂及B1室內皆未核。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('bc-neighbor-context').visible=i===0||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
