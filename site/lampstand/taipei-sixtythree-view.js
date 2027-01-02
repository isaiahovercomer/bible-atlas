import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtythree} from './taipei-sixtythree.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會六十三會所請勿停車').catch(()=>{});
const {s:hall}=taipeiSixtythree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.25,.075,[0,4.5,8],19,12,'2025年街景：銀格玻璃、綠棚、金字牌及粉綠捲門；樓上共享華廈。'],
 ['entry',-.09,.025,[.35,1.9,8.7],15.5,6.7,'左側雙段銀色方格與灰石柱，右側捲門；正確人行入口未確定。'],
 ['sign',.10,.015,[4.4,3.25,9.25],6.5,2.5,'2021近照及2025街景：銀底金字台北市召會、六十三會所、左圓徽。'],
 ['shutter',.12,.035,[4.4,1.66,9.3],7.0,4.7,'右奶灰捲門、粉綠條帶及請勿停車；不推定專屬車庫。'],
 ['glass',-.25,.025,[-2.1,1.7,9.1],8.5,4.7,'灰粗石柱間雙段銀格玻璃，左側宿主共用入口候選。'],
 ['upper',-.22,.15,[0,11.5,0],20,29,'公開門牌7層華廈；上部灰石、深框窗、右側黑格柵。'],
 ['roof',-.20,1.15,[0,19,0],20,23,'綠色屋簷可見，未見屋頂宗教招牌；背面與尺寸待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t63-public-lane').visible=i===0||i===1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
