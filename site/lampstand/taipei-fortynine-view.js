import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortynine} from './taipei-fortynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortynine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.30,.18,[0,19.0,0],27,57,'圓山名宮11層共享宿主；四十九會所官方登錄178號4樓，並非整棟。'],
['entry',-.03,.02,[0,2.25,11.2],21,6.6,'一樓左車庫坡道、汽車美容及右側商牌，共用通道候選；專屬會所入口未核。'],
['floor',-.08,.02,[0,11.8,11.1],18.5,7,'四樓為聚會地址；窗帶為宿主外觀，實際戶界未核，不代表全層會所。'],
['garage',-.58,.04,[-6.35,1.4,11.6],7.9,5.8,'左側車庫坡道及獨立汽車美容門面；不是已確認的會所入口。'],
['sign',.04,.035,[-1.3,3.0,11.5],16.5,6.5,'白底黑字SUPER SHINE、獨立直牌與藍色商業帶，非召會招牌。'],
['upper',-.18,.19,[0,23.4,0],22,28,'米褐磁磚、中央黑玻璃直帶、上部窗格與屋頂立塔。'],
['roof',-.36,.85,[0,32.8,0],22,24,'衛星綠色屋面及街景屋頂立塔，兩側未有可辨會所招牌。後側僅示意。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t49-neighbor-context').visible=i===0;hall.getObjectByName('t49-street-trees').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
