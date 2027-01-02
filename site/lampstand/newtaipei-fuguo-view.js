import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiFuguo} from './newtaipei-fuguo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiFuguo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.34,.15,[0,10.7,3.0],25,33,'富國路灰白磁磚、鐵籠窗和綠棚，128號6樓，家具商場非會所。'],
['entry',.02,.03,[-.45,1.63,9.30],6.6,4.8,'2026年7月：126號公共通道，紅褐柱、藍綠門牌、綠布告與銀框格窗。'],
['bell',.02,.015,[.10,1.56,9.38],1.7,2.0,'共同入口對講機旁手寫召會128六樓標註；不重現私人住戶資訊。'],
['sign',1.22,.05,[-6.79,16.05,9.55],4.8,5.0,'西向米白底紅字神愛世人，2025街景與2026年7月照片佐證。'],
['east',-1.25,.06,[-6.79,16.05,9.55],4.8,5.0,'東向牌面嚴重褪色，2025街景可見但不能辨字，故不補字。'],
['upper',.20,.15,[0,15.7,6.5],16.5,14.0,'六樓位於共用住宅商業宿主；窗、綠棚與上層陽臺；實際六樓戶界未核。'],
['roof',.40,.75,[0,11.3,0],32,33,'屋頂可見暗灰棚；未見可辨宗教屋頂牌，後側及尺寸未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt55-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
