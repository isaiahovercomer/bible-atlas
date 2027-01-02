import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtyone} from './taipei-sixtyone.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十一會所耶穌是主').catch(()=>{});
const {s:hall}=taipeiSixtyone(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.23,.12,[0,6.0,10],31,20,'北投路正面：弧形玻璃磚、藍白雙面牌、商業門面及公共廣場。'],
 ['entry',-.08,.04,[-6,2.9,11.8],14.8,7.5,'B1之1為會所地址；可核實招牌與玻璃磚牆，專屬階梯及入口路線未核。'],
 ['sign',.55,.015,[-7.65,1.98,12.1],4.6,4.8,'2023近照與2025街景核對：藍白立式牌；側面耶穌是主。'],
 ['shop',.12,.05,[3.1,3.0,11.5],17.5,9.4,'麥當勞與元大證券為宿主商業店面，不是會所入口。'],
 ['plaza',-.35,.24,[-3,2.2,13.8],32,16,'前院磚鋪與盆植、公共通道；機車僅為街道環境不再現。'],
 ['upper',-.22,.14,[-1,23.3,0],29,54,'14層住商混合宿主，米褐直柱、青藍玻璃與灰色凸陽臺。'],
 ['roof',-.20,1.22,[-1,40.5,0],28,34,'未見屋頂宗教招牌；屋面及背面僅概略且非會所專屬。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t61-front-public-plaza').visible=i===4||i===0||i===1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
