import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtyfive} from './taipei-thirtyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.16,.21,[0,10.5,2],35,35,'地面白磚會所與七樓宿主、左立牌、兩黑牌及37/39共用拱口。'],
['entry',.04,.04,[-3.58,1.82,8.7],12.4,6.0,'2025年關閉銀灰捲門、熄滅電子牌、窄拱入口和雙黑牌。'],
['open',.04,.04,[-3.58,1.82,8.7],12.4,6.0,'2022年1月開放玻璃窗、紅電子牌及窄拱入口；室內及LED字樣不補造。'],
['sign',1.15,.04,[-8.2,5.03,9.04],4.0,4.8,'左側突出白底褪紅神愛世人；西面不可辨字，保留白色外殼；特寫暫隱露台欄杆。'],
['plaques',.04,.02,[-4.1,.88,9.0],9.5,3.0,'左黑底白字台北市召會，右第三十五聚會所及中央白磚花槽隔柱。'],
['arch',.14,.03,[3.55,1.8,8.82],7.1,4.9,'右側37、39號較大共用拱門和金色號碼；會所自身窄拱門另列。'],
['roof',.65,.76,[0,14,0],33,29,'淺灰屋面及退縮屋突，未見宗教牌；後側與精確戶界待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t35-context').visible=i!==3;hall.getObjectByName('t35-top-rail-terrace').visible=i!==3;hall.getObjectByName('t35-street-trees').visible=i===0||i===6;hall.getObjectByName('t35-open-frontage').visible=i===2;hall.getObjectByName('t35-closed-shutters').visible=i!==2;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
