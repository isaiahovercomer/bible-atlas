import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiSande} from './newtaipei-sande.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiSande(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.14,.21,[2,18.0,6.0],62,56,'集英堡13層住宅宿主、深灰底部石材與42會所入口；右住宅翼棟分開。'],
['entry',.025,.012,[4.9,2.24,8.55],10.3,5.8,'2025年深紅字新北市召會及42會所，銀灰捲門、黑凹門楣、左右柱燈。'],
['address',.38,.02,[8.72,1.64,8.8],4.0,3.1,'右柱30號門牌、黃白格燈，右鄰未署名捲門不納入會所。'],
['driveway',.10,.09,[22.7,1.9,14.9],11.0,5.8,'右側集英堡共同灰石閘門與棕色格柵，並非已核實會所專屬車庫。'],
['host',-.12,.14,[0,20.4,8.0],39,47,'住宅上層垂直米灰磚柱、藍綠窗、銀灰遮板與頂層分帶。'],
['court',.30,.20,[0,2.0,12.5],36,14,'前院公共灰米石磚、左圓景觀、右階梯植栽及社區玻璃入口。'],
['roof',2.25,.62,[0,28,0],50,43,'平屋頂與屋突；右住宅翼棟白色格柵為社區設施，未見屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt42-courtyard-landscape').visible=i===0||i===1||i===2||i===3||i===5||i===6;hall.getObjectByName('nt42-right-community-driveway').visible=i===0||i===3||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
