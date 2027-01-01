import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentyfive} from './taipei-twentyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.36,.23,[-1.1,6.9,.6],25,23,'四層共用住宅、左右5R樓梯高塔、紅白斜切原牌與雙面直牌。'],
['entry',.035,.027,[.85,2.19,6.98],13.5,6.8,'灰白底紅書法台北市教會、右紅底白字第二十五聚會所；保留實景原字。'],
['south',-1.21,.13,[6.58,5.55,7.18],5.4,5.5,'朝南的白底紅書法直牌：神愛世人。'],
['north',1.23,.13,[6.58,5.55,7.18],5.4,5.5,'朝北的白底紅書法直牌：耶穌是主。'],
['shutter',-.08,.035,[-8.62,1.64,6.95],3.9,4.5,'左側低棚白底紅字我們乃是傳基督耶穌為主、灰金屬捲門；用途未核。'],
['door',.09,.027,[-.10,1.36,6.68],9.2,4.6,'後退木色入口、小階、青色鐵窗及綠色公告框；細字未補寫。'],
['tower',-.42,.54,[0,9,2.8],19.5,19.3,'兩端米灰樓梯高塔、三排格窗、頂部綠棚；未見屋頂經文牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t25-neighbor-context').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
