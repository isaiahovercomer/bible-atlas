import * as T from '../vendor/three/three.module.min.js'
import {taipeiFiftytwo} from './taipei-fiftytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','耶穌是主神愛世人台北市召會第五十二聚會所陽信銀行延吉分行').catch(()=>{});
const {s:hall}=taipeiFiftytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.25,.16,[.6,11.6,0],38,39,'11號2樓之1：白紅橫牌及藍玻璃、七層共用大樓，1樓陽信銀行。'],
['entry',.25,.025,[9.65,2.68,8.48],6.8,6.8,'右側白框金棕半圓拱與11號門牌；共有出入口，不推定內部。'],
['sign',.05,.03,[-.65,7.30,8.9],18.7,5.6,'二樓白底紅字：神愛世人／台北市召會第五十二聚會所，藍色圓弧棚。'],
['north-sign',-1.43,.018,[-8.75,6.73,9.76],4.7,3.9,'北面（9號方向）白底紅字神愛世人。'],
['south-sign',1.43,.018,[-8.75,6.73,9.76],4.7,3.9,'南面白底紅字耶穌是主。'],
['parking',.09,.015,[9.95,3.45,9.17],7.3,8.0,'B1公共停車方向牌；真正車道及內部未核，不視為會所車庫。'],
['roof',-.41,.82,[.9,22.6,0],26,27,'共享7層宿主退縮屋面概略；無已核實屋頂經文牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t52-neighbor-context').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
