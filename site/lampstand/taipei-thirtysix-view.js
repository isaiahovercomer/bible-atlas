import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtysix} from './taipei-thirtysix.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtysix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.21,.14,[0,22,1],62,69,'南面地面會所、15樓住宅宿主與東側另棟車庫。'],
['entry',.04,.035,[4.4,1.55,10.35],9.7,5.2,'215號黑框玻璃門、棕色雙把、右黑直字和左綠門牌；灰石斜坡。'],
['sign',.04,.03,[-1.86,4.20,9.94],7.8,6.5,'中央黑橫葉格柵上淺銅金耶穌是主，非屋頂招牌。'],
['facade',.04,.04,[-1.8,2.8,10.1],22,7.0,'兩組深灰雙排玻璃、部分外傾開啟、中央高格柵及入口。'],
['east',.95,.14,[10,7.2,7],27,17,'2024年東側大方格磚；右旁矮屋鐵捲門及棚非會所車庫。'],
['north',3.04,.14,[0,22,-8],59,68,'2025年大度路側住宅凸窗、白磚與紅色社區共用入口。'],
['roof',.75,.76,[0,25,0],62,69,'屋頂灰面、淺色女兒牆、退縮屋突與多棟住宅；未見宗教屋頂牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t36-context').visible=i===0||i===4||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
