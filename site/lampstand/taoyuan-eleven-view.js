import * as T from '../vendor/three/three.module.min.js'
import {taoyuanEleven} from './taoyuan-eleven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會十一會所生命真理社聚會時間').catch(()=>{});
const {s:hall}=taoyuanEleven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.43,.12,[0,7.25,1.5],15.7,18.3,'雙併白磚與粉紅色帶、銀欄格、6號藍階；右白牆有會所紅字。'],
 ['entry',.18,.06,[4.1,2.0,6.95],4.5,5.8,'6號門牌、右側藍色窄梯及扶手；低層捲門用途未核。'],
 ['sign',1.35,.025,[5.55,4.15,4.35],4.3,5.7,'右側白牆淡黃底紅字桃園市召會十一會所；保留現行紅字。'],
 ['meetings',.01,.02,[3.86,1.71,7.03],2.5,1.8,'6號藍白門牌及白底藍字聚會時間牌，細項時間不重製。'],
 ['student',.015,.02,[3.57,4.27,7.03],2.6,2.0,'連續白框窗最右小白標，深字生命真理社。'],
 ['shutters',.02,.06,[-.3,1.59,6.95],11.2,5.5,'兩扇棕色捲門及金屬反光板；不推定車庫用途或8號法律權屬。'],
 ['context',-.42,.15,[-2.5,7.3,1.0],19.9,18.6,'10號相鄰住宅與6號雙併立面分開；不併入會所。'],
 ['upper',.4,.24,[0,12.2,1.0],14.2,8.5,'深灰遮棚、銀欄格及右側退縮高牆；屋頂文字未確認。'],
 ['cages',.01,.03,[0,10.5,6.7],11.6,6.8,'兩層金屬密欄陽台、隔板與遮棚，只重建外觀。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("ty11-neighbor-10").visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
