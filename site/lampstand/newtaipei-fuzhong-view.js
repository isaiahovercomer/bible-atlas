import * as T from '../vendor/three/three.module.min.js'
import {newTaipeiFuzhong} from './newtaipei-fuzhong.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newTaipeiFuzhong(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.48,.19,[0,6.6,0],32,26,'板橋區館前西路213巷34號；米黃小磚、雙陽臺、圓窗與白色屋面；法定樓層待核。'],
['entry',.10,.02,[7.5,2.0,6.6],10.7,7.9,'34號石柱、網狀鐵門、可見深廊與右側綠色弧形玻璃棚、弧頂鐵門；相鄰棚門歸屬與室內動線待核。'],
['sign-jesus',-1.04,.04,[4.43,7.37,6.90],4.7,8.5,'2025年5月34號側面，白底深紅耶穌是主，招牌靠近圓窗與入口。'],
['sign-love',1.06,.05,[4.43,7.37,6.90],4.7,8.5,'2025年5月30號側面與8月照片，白底深紅神愛世人、下方喇叭。'],
['side',-1.40,.04,[-9.62,7.0,4.50],4.8,6.6,'南雅東路100巷另一面直牌：新北市召會、府中（右）聚會所（左），與正門雙面招牌分開。'],
['upper',.18,.13,[-.6,7.95,6.3],25,19,'兩列寬實牆陽臺、上層鐵窗及青綠遮棚，門面外掛空調。四層為可見外觀估計。'],
['roof',.35,1.05,[0,10,0],31,32,'衛星圖長方白色屋頂、側邊青灰與小灰色附屬區；未見屋頂招牌，未核精確分界與法定樓層。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('fz-neighbor-context').visible=[1].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
