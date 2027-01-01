import * as T from '../vendor/three/three.module.min.js'
import {meide} from './meide-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=meide(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.46,.09,[.1,10.2,-.7],15.8,24.5,'2025年10月：兩扇寬捲門、雙面招牌、六層米褐外牆與淺斜金屬屋頂。'],
['entry',.24,-.04,[.2,1.85,.40],14.1,6.6,'2022年3月開門街景：雙寬銀框玻璃門；2025年兩扇銀捲門關閉。'],
['east-sign',-1.30,.04,[-5.86,6.45,1.90],4.65,6.0,'東側來向：白底紅字台中市召會、紅底白字美德會所。'],
['west-sign',1.30,.04,[-5.86,6.45,1.90],4.65,6.0,'西側來向：同一垂直招牌另一面。'],
['upper',.39,.14,[-1.8,13.6,-.30],12.8,17.8,'四個上層窗列及鐵格陽臺，六層共享樓身，灰綠金屬斜頂。'],
['verse',.04,.01,[-1.7,4.65,1.50],9.5,3.3,'紅白橫招：神愛世人，兩端紅底圓形圖章。'],
['context',.50,.08,[.1,10.6,-.55],28,26.0,'右側美德街283巷、玻璃窗、橫條門和小雨遮；鄰屋僅供參照。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('md-neighbor-context').visible=i===6;for(const n of ['md-main-shutter','md-side-shutter','md-projecting-sign'])hall.getObjectByName(n).visible=i!==1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
