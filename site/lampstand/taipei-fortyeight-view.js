import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyeight} from './taipei-fortyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.32,.18,[0,11.5,0],26,37,'166巷7號2022年3月窗牌與宿主七層；兩個官方地址相異，現行聚會位置待核。'],
['entry',.02,.02,[0,2.1,8.7],17.5,6.5,'左公共階梯、玻璃磚、信箱與右側玻璃門；專屬上樓通道未確認。'],
['sign',.02,.01,[1.55,5.18,8.93],5.5,2.85,'2022年窗牌米白底橘紅字：台北市召會／第四十八聚會所，左耶穌是主，右神愛世人。'],
['side',.48,.09,[7.9,3.6,7.3],17.0,11,'南側狹窄通道與右鄰非會所，白圓柱、窗格、花台；不聲稱為會所車庫。'],
['flag',.18,.06,[2.1,3.1,9.2],8.8,8.5,'2020年11月照片限定：門前白旗紅字耶穌是主；2022年未見，不屬常設。'],
['upper',.24,.19,[0,13,4.0],20,22,'七層宿主、灰白長磁磚、茶色封窗與圓角窗台、植栽；上層不作會所專屬。'],
['roof',.38,.80,[0,15.4,0],26,27,'屋緣及衛星可見輪廓，無辨認到宗教屋頂牌；屋面與後側細節未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t48-neighbor-context').visible=i===3;hall.getObjectByName('t48-historic-flag-2020').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
