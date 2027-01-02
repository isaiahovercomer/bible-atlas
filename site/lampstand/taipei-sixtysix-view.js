import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtysix} from './taipei-sixtysix.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會六十六會所當信靠主耶穌').catch(()=>{});
const {s:hall}=taipeiSixtysix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.32,.09,[0,3.3,6.2],11.6,10.2,'2025街景：4層共享宿主，左轉角奶灰磚與黑格柵、中英牌、右側人行門。'],
 ['entry',.06,.02,[0,1.6,6.9],9.4,4.8,'黑色狹門、兩枚長方燈、灰柱；右側共用門與會所區別。'],
 ['sign',.03,.008,[-1.4,2.30,7.1],5.0,2.9,'2023近照白字台北市召會六十六會所及黑底英文招牌。'],
 ['board',.03,.01,[-1.4,1.48,7.13],5.2,3.0,'公告欄僅以抽象色塊示意，不重製可識別照片或名錄。'],
 ['corner',-.95,.07,[-2.2,2.4,6.5],9.6,7.2,'2025北角街景：左圓弧牆、黑竪格、側牆窗棚與屋頂帆棚。'],
 ['upper',-.28,.14,[0,6.2,0],12.8,17.5,'樓上四層可見外觀及白鐵格欄，不當作會所專屬。'],
 ['roof',-.35,1.12,[0,10.5,0],13.5,17,'深色金屬棚可見；無可讀屋頂宗教牌，背面未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
