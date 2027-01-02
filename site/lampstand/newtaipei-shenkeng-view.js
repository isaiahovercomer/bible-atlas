import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiShenkeng} from './newtaipei-shenkeng.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiShenkeng(true);s.add(hall);const lightboxes=[];hall.traverse(o=>{if(o.userData.lightbox&&o.material?.isMeshStandardMaterial){o.material=o.material.clone();lightboxes.push(o.material)}});
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.38,.15,[0,11.4,1.5],15,33,'文化街32號7層宿主；官方2樓，紅字橫牌及右側神愛世人雙面牌。'],
['entry',.03,.02,[0.1,2.05,9.45],9.8,5.2,'32號綠色門牌、右半圓扇格氣窗與金屬門、左棕色捲門、側牆公告；專屬上樓室內路徑未核。'],
['sign',.02,.02,[0,4.16,9.58],9.8,2.65,'橫式白底朱紅新北市召會深坑會所，依2025年11月現況。'],
['west',-.86,.09,[4.50,6.02,9.9],5.0,6.4,'2025年西向側：白底淡紅直書神愛世人，金屬架，下側獨立Melody商牌。'],
['east',.92,.10,[4.58,6.01,9.9],5.2,6.4,'2025年東向側：同一橫向突出雙面牌神愛世人、粉白東牆條帶。'],
['historic',.04,.03,[0,2.78,9.53],10.2,7.2,'2021年4月日期限定：橙白Melody商業橫牌與玻璃店面，不是現況，2025改捲門。'],
['roof',.43,.82,[0,17.7,0],19,23,'屋緣綠色欄架與灰色屋面，兩向未見宗教屋頂牌；後側細節仍未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('sk-neighbor-context').visible=i===0;hall.getObjectByName('sk-historic-2021-storefront').visible=i===5;hall.getObjectByName('sk-current-2025-shutter').visible=i!==5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;lightboxes.forEach(m=>{m.emissive.set(night?'#e4e8df':'#000000');m.emissiveIntensity=night?.68:0});b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
