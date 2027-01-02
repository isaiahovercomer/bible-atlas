import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyone} from './taipei-fortyone.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyone(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.18,.12,[0,20.0,5.5],42,60,'白色突出西翼與凹入141立面，2樓會址；樓身層數近似。'],
['entry',.05,.01,[8.2,1.5,8.4],4.7,4.2,'右側神愛世人下方凹入玻璃雙門及雨棚。'],
['name',.02,.01,[2.3,5.96,8.6],15.8,3.8,'2025年正面白底紅字台北市召會 第四十一聚會所。'],
['scripture',.02,.01,[8.5,4.1,8.65],5.0,4.2,'神愛世人；右紅細牌褪色，上三字待近照複核。'],
['west',-.72,.20,[-5,20,5],40,60,'前凸白色西翼、金屬籠窗、空調及凹立面。'],
['shops',.08,.07,[4,3.5,11.6],33,9.5,'紅色銀行、黑MOMA、藍鐘表店與前方綠棚為其他設施。'],
['roof',.40,.82,[0,23.5,0],44,56,'屋頂輪廓未見可辨宗教牌；背面未知。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t41-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
