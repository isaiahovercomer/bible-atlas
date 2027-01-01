import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwenty} from './taipei-twenty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwenty(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.52,.15,[0,6.7,2.9],25.0,22.8,'四層連棟、5R梯間，東端四字牌與西端長直牌均有雙面核對。'],
['entry',-.78,.04,[-3.3,7.45,8.65],16.5,11.6,'東面四片神愛世人；西端長牌另一面同為台北市教會第二十聚會所。'],
['westsign',.78,.08,[3.5,7.2,8.60],16.5,11.8,'西面兩組白底紅字牌；長牌下緣紅底白字兩列第二十、聚會所。'],
['porch',.01,.015,[0,2.25,8.28],15.7,6.6,'退縮騎樓、灰雨遮、馬賽克石柱、銀白欄杆、左右格門及中央兩窗。'],
['facade',.01,.045,[0,6.85,7.9],16.9,17.4,'正立面乳灰細磁磚、褐色梯間及四層窗格；連棟使用範圍未核實。'],
['windows',-.10,.145,[0,7.4,8.03],15.6,10.8,'二層左扇形鐵格、右斜網；三層凸窗與弧形鐵格；四層綠頂棚。'],
['roof',.50,.98,[0,10.3,0],24.0,20.5,'建管4R／5R梯間，灰平屋頂及前綠棚概略，南側受遮擋。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t20-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
