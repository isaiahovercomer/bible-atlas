import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortytwo} from './taipei-fortytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.27,.16,[1.2,20,6],38,60,'大華生活家12層兩棟粉橘宿主，B1會所入口在左前緣。'],
['entry',-.03,.02,[-8.45,2.47,11.42],7.6,7.2,'兩銀柱、白底紅字、淡綠弧棚、米色階梯、左右門片及167門牌。'],
['name',.02,.02,[-8.45,3.92,11.52],5.9,2.3,'台北市召會／第四十二聚會所兩行紅字；現況與2022近照一致。'],
['gate',-.13,.02,[-8.45,1.6,10.33],6.1,4.1,'左黑鐵金色花飾、右灰格門板、藍板深處字樣未核；地下入口路線不臆造。'],
['north',-.78,.10,[-10,4.8,6.6],27,16,'左現代灰白鄰棟與棕格車庫門，不是會所；狹道入口獨立。'],
['south',1.24,.21,[8,17,0],30,49,'159巷可見粉橘磁磚、粗灰陽臺，公共社區動線非B1會所專用。'],
['roof',.45,.78,[1,24,0],39,60,'灰屋頂與植栽；前後屋頂未見可辨宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t42-neighbor-context').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
