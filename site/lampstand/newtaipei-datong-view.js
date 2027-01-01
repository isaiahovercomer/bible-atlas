import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiDatong} from './newtaipei-datong.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiDatong(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.32,.22,[.7,11.0,8.0],44,43,'左青綠玻璃塔樓、右六個可見層、南側34巷長立面；金字入口與車庫。'],
['entry',.02,.025,[-.15,2.67,16.1],10,6,'粉棕石匾金字新北市召會三重會所及英文、LED匾與玻璃門。'],
['garage',.33,.14,[5.5,1.8,20.4],8.1,6.4,'右側獨立車庫通道請勿停車，綠色斜頂、黃黑警示角條。'],
['south',-1.44,.13,[-7.4,11.2,0],40,27,'34巷南側米灰小磚、凸柱、底層格柵、二層大窗與三層綠色格籠。'],
['tower',-.14,.19,[-4.0,13.4,15.0],14,29,'正面青綠玻璃塔樓，外推窗與右側四排上層窗；塔高為推估。'],
['ramp',-.26,.24,[.7,1.5,20],17.5,8.2,'圓弧石磚前院、左無障礙坡道、右花台與黑色裝飾鐵門。'],
['roof',2.14,.62,[0,16,0],32,29,'衛星可見青綠頂面和灰平屋面；未見屋頂宗教牌、北背未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt41-neighbor-context').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
