import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventynine} from './taipei-seventynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','神愛世人臺北市召會第79會所').catch(()=>{});
const {s:hall}=taipeiSeventynine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.18,.075,[0,6.4,6.9],14.6,17.5,'2025年3月：泉源會所橫招牌、玻璃入口與上方倚翠大樓。'],
 ['entry',.03,.025,[1.95,1.48,7.1],8.0,4.8,'B1臨街入口：白框玻璃雙門、右門牌28及信箱黑燈。'],
 ['sign',.04,.03,[1.1,2.94,7.2],12.5,2.8,'左藍底白字「神愛世人」，右白底藍字「臺北市召會第79會所」。'],
 ['historical',.83,.11,[4.48,5.9,7.3],5.0,5.5,'2020及2022年紀錄的藍色投射側牌；2025未見，文字未核實。'],
 ['stairs',-.51,.065,[-3.05,1.85,7.9],6.7,5.5,'左側獨立鋼梯通往上層棕門；不當作會所車庫或B1下行入口。'],
 ['upper',-.26,.14,[0,11.8,6.1],22,28,'倚翠大樓共享樓體，七層社區資料，立面比例推估。'],
 ['roof',-.40,1.03,[0,13,0],25,28,'可見屋頂未證實宗教牌；背面和尺寸待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("t79-historical-sideboard").visible=i===3;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
