import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventytwo} from './taipei-seventytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSeventytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.40,.05,[1.3,6.6,7.1],19.0,15.5,'2025年5月雙方向：二樓封窗、黑LED、右共用門、會所白紅直牌。'],
 ['entry',.01,.01,[3.0,1.56,8.8],14.7,5.3,'鋼玻璃共用門、弧形雨遮；嘉寶珠寶與右全家95號是獨立商家。'],
 ['sign',-.08,.015,[1.9,5.10,9.0],10.5,4.8,'二樓銀灰封窗、黑色LED（全文未辨）、兩台冷氣。'],
 ['west',-1.00,.018,[6.20,6.28,10.02],5.9,6.0,'91號西面白紅台北市召會七十二會所（無第字）。'],
 ['east',1.03,.018,[6.50,6.28,10.36],6.4,6.3,'95號東面部分被全家招牌遮擋，2024至2025同樣，中央未辨。'],
 ['upper',-.17,.15,[0.8,10.4,0],19.6,23.2,'共享灰色樓體、斜角窗、銀格欄、深紅樓梯窗；只有二樓會所。'],
 ['roof',-.23,1.12,[0,14,0],22,24,'未見屋頂宗教牌，背面、法定樓層與尺寸待核；2019舊牌只列資料。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
