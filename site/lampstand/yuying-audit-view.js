import * as T from '../vendor/three/three.module.min.js'
import {yuying} from './yuying-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=yuying(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.46,.31,[3.0,30,-28],108,93,'2026年5月｜大甲花園城16層共享大樓，官方聚會地址育英路280號9樓。'],
['entry',-.20,.035,[.27,4.4,2.2],21,13.5,'灰石拱門、圓窗、右至左大甲花園城字樣、中央柱、公共方格玻璃。'],
['west',-1.08,.25,[1.5,29,-24],110,88,'經國路側：粉米色住宅外牆、轉角包窗、灰石底座，非整棟會所。'],
['east',.90,.25,[2.5,29,-29],107,89,'育英路東側：紅色方格、灰石商業底座與綠色雨棚。'],
['roof',.35,1.08,[3.0,34,-29],108,102,'衛星與平面輪廓的環形樓群、中庭；天臺細節不作臆測。'],
['floor9',-.10,.05,[3.0,30,-15],100,75,'官方門牌只確認9樓，不知確切單元或窗戶，所以不把整層標金色。'],
['context',-.35,.20,[.27,10,-1],53,34,'育英路公共入口與鄰店；左側破損招牌歷史為花園小吃，不是召會。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('yy-street-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
