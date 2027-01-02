import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiXinshi} from './newtaipei-xinshi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiXinshi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.26,.13,[0,36.5,4],44,105,'707號1樓位於23層名軒海樂地宿主西南側；不等於全部12棟社區。'],
['entry',.025,.02,[-1.75,2.40,12.00],7.1,6.3,'2024年10月公開正面照：黑金屬框落地玻璃、白紅神愛世人、左單開門。'],
['sign',0,.01,[-1.75,4.35,12.28],5.4,1.8,'現址白色燈箱紅字神愛世人；未見屋頂或側面宗教牌。'],
['glass',-.06,.025,[-1.75,1.84,12.00],5.6,4.4,'左單開玻璃門與紅圓標記，黑框窗格；僅可見的門面，未重作室內。'],
['west',-.76,.25,[-2,39,0],53,105,'西南角米白淺褐塔樓、凹入陽臺與垂直窗列。'],
['boundary',.09,.05,[2,4.0,11.7],27,13,'其他店面、二樓藍綠玻璃與柱列均為共用裙樓；其他店名現況未核。'],
['roof',.40,.76,[0,45.5,0],56,92,'灰白平屋面及挑簷；沒有可辨宗教牌，其他棟與屋內待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt52-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
