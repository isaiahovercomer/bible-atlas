import * as T from '../vendor/three/three.module.min.js'
import {taipeiNineteen} from './taipei-nineteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiNineteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.45,.08,[0,7.7,1.9],25.9,26.8,'臺大學生中心：5R，灰黑石板及雙層玻璃入口，上方奶白小方磚與深遮陽翼。'],
['entry',.03,.015,[0,2.8,8.1],15.9,8.4,'鏡面原刻字台北市教會台大學生中心；玻璃門、灰階梯、花台與球形燈。'],
['sign',.06,.03,[8.12,9.18,7.65],6.8,9.0,'轉角直牌西面淡白底褪紅字：神愛世人、耶穌是主。'],
['southsign',1.35,.07,[8.12,9.18,7.65],6.8,9.0,'98巷南面淡白底紅字台北市召會學生中心；不是屋頂牌。'],
['southdoor',1.42,.06,[8.65,2.8,1.75],16.3,10.0,'南側玻璃門、深色鐵撐雨棚、長窗經文、花欄及黑橫帶。'],
['fins',-.10,.12,[0,10.8,6.5],15.7,12.0,'三排深灰遮陽翼及窄陽臺，兩側獨立單窗。'],
['roof',.67,.91,[0,12.15,0],26.2,25.2,'灰白平屋面及局部綠棚依航照近似；北側及東側受鄰建遮擋。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t19-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
