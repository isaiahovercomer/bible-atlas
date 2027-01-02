import * as T from '../vendor/three/three.module.min.js'
import {taipeiFifty} from './taipei-fifty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFifty(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.36,.21,[0,6.1,0],22,23,'6號1樓共享宿主；左斜坡、銀字灰柱、三窄窗、上層長鐵網。'],
['entry',-.04,.025,[-1.0,1.8,6.15],11.6,5.2,'左內縮斜坡入口及銀字立柱、深灰磚和窄長窗，鄰戶分開。'],
['sign',-.05,.02,[-2.04,1.79,6.58],2.65,3.15,'右欄臺北市召會、左欄第五十聚會所，銀色直字，綠白6號門牌。'],
['windows',.15,.02,[1.58,1.61,6.50],7.25,4.1,'深灰水平磚、三組黑色直格窄窗及粗面灰色底座。'],
['ramp',-.49,.04,[-3.48,1.08,6.32],4.5,3.5,'左入口灰色斜坡及雙扶手，非車庫。內部實際動線未核。'],
['upper',-.21,.18,[0,8.0,1.5],13.1,11.7,'二樓長菱形鐵網、三樓左窗與右側花槽、四樓長白窗。'],
['roof',-.44,.85,[0,11.4,0],13,17,'衛星窄巷排屋屋面；法定樓層及後側細節未核，無可辨屋頂牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t50-neighbor-context').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
