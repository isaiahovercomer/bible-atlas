import * as T from '../vendor/three/three.module.min.js'
import {taipeiEightyfour} from './taipei-eightyfour.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會神愛世人召會是活神的家').catch(()=>{});
const {s:hall}=taipeiEightyfour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.69,.15,[0,2.35,.95],8.5,6.7,'2026入口照片及2025側面街景：16B門廊與兩面轉角招牌。'],
 ['entry',-.035,.02,[.3,1.65,2.8],4.9,4.1,'16B獨立玻璃門、銀灰柱、右門牌、左扶手、霧藍雨遮。'],
 ['sign',.60,.06,[.45,3.60,2.1],8.3,3.25,'正面白底紅字台北市召會及英文；右側紅底白字神愛世人。'],
 ['stair',.04,.52,[.20,.65,1.9],4.4,3.8,'2022入口照可見下行階梯及木牆金字召會是活神的家；非完整地下樓。'],
 ['side',1.50,.03,[1.90,2.3,0],8.3,5.4,'2025紅底白字神愛世人側牌、奶白橫紋牆與兩側窗。'],
 ['context',.51,.13,[0,5,0],15,15,'入口周邊米棕磚與白磚住宅；上部關係僅為上下文示意。'],
 ['common',2.93,.08,[0,1.4,-6.3],6,5.2,'莊敬路289巷16號西側共用門，2025街景；不是16B專屬入口。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("t84-shared-host").visible=[0,5,6].includes(i);hall.getObjectByName("t84-west-common-door").visible=i===6;hall.getObjectByName("t84-tan-neighbor-upper").visible=i!==6;hall.getObjectByName("t84-white-host-context").visible=i!==6;hall.getObjectByName("t84-entrance-pavilion").visible=i!==6;hall.getObjectByName("t84-corner-sign").visible=i!==6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
