import * as T from '../vendor/three/three.module.min.js'
import {taipeiEight} from './taipei-eight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiEight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.28,.18,[0,7.5,1.4],29,26,'廈門街113巷17之3號，中央4層、兩側5R白磚塔體，紅白懸掛招牌。'],
['entry',-.06,.055,[-1.35,2.6,9.4],17.6,8,'深藍灰底金字台北市召會／第八聚會所、銀棚、左端銀門與奶茶色拱棚。'],
['sign-west',-1.57,.015,[5.73,8.23,8.90],4.5,8.8,'西側可讀白底紅字神愛世人、耶穌是主、台北市召會；紅底白字第八聚會所。'],
['sign-east',1.40,.035,[5.73,8.23,8.90],4.5,8.8,'東側相同文字與配色，三組金屬斜支架。'],
['gate',-.10,.05,[-1.10,1.65,10.70],13,6.3,'銀色雙扇鐵門、淡藍圓徽與白磚門柱。'],
['upper',.18,.11,[0,8.6,7.1],19,15.8,'中央玻璃窗、綠遮棚、垂掛植栽、右塔與左塔小窗。'],
['roof',.32,1.04,[0,12.7,0],23,24,'建管中央4R及兩端5R，航照淺色主屋頂、紅色與窄綠區。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t8-neighbor-context').visible=[1].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
