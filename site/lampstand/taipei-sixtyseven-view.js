import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtyseven} from './taipei-sixtyseven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSixtyseven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.28,.09,[0,4.9,7.3],15.5,13.5,'2025兩角度街景：白紅橫牌、中間直牌、右四片經文牌與左二樓青綠窗。'],
 ['entry',.04,.025,[0,1.7,8.2],12.7,6.0,'中央銀色捲門、左共有門候選及右玻璃門；右鄰鍋物是別的商家。'],
 ['sign',.05,.01,[0,3.65,8.6],13.6,4.0,'紅字台北市召會第六十七會所及神愛世人、耶穌是主橫牌。'],
 ['west',-1.03,.015,[5.68,6.15,10],5.6,5.7,'2025年4月對街西側：右四片白底紅字耶穌是主。'],
 ['east',1.03,.015,[5.68,6.15,10],5.6,5.7,'2025年4月東側：右四片白底紅字神愛世人。'],
 ['upper',-.2,.15,[0,7.0,0],17,20,'四層可見外觀、二樓青綠窗、淡色棕色磁磚與鐵格欄。'],
 ['roof',-.30,1.12,[0,11,0],18,21,'未見屋頂宗教牌；背面、尺寸、戶界未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
