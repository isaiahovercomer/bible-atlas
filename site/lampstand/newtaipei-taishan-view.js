import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiTaishan} from './newtaipei-taishan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiTaishan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.16,[11,18,1],70,54,'台北橘園12層住宅共用宿主，官方22號九樓在西段；無確認的外牆宗教牌。'],
['west',-.48,.16,[-1.2,17.5,2],32,43,'西段紅棕窄磚窗塔、米灰採光井及右側綠雨罩窗格。'],
['entry',.06,.035,[.45,1.35,7.9],7.5,3.9,'官方點附近可見住戶共用鋼格門，沒有可辨22號門牌，不當確定專屬入口。'],
['windows',.22,.045,[4.8,12.0,7.9],10.5,7.5,'銀灰凸窗鐵格及綠雨罩、米灰內凹方磚；不標特定住戶或會所戶界。'],
['approach',-.78,.12,[3.5,3.1,11.0],29,10.2,'廣場北側橘園紅磚宿主與藍花臺、磚鋪步道；南側市民活動中心分開。'],
['ramp',1.40,.07,[33.7,1.6,5.3],12,7,'東側民權街社區公共橙欄斜坡及警衛窗，非確證的22號專屬入口。'],
['roof',.45,.80,[11,18,0],64,53,'灰米屋面、連接多段住宅；後方遮蔽，無可辨屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt48-community-scene').visible=i===0||i===4||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
