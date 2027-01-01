import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwelve} from './taipei-twelve.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwelve(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.70,.38,[0,5.9,0],30.0,28.0,'民族街1號狹長三層會所，十二／八十一／八十三／一一二共址。'],
['entry',-.07,.04,[-.12,1.85,14.1],8.0,6.1,'深灰石階、黑大雨棚、米磚柱、金屬玻璃門與扶手。'],
['sign',-1.21,.04,[-5.45,8.8,11.6],5.7,5.8,'左銀灰塔牆紅色立字神愛世人、窄窗。'],
['blacksign',.03,.03,[3.67,1.90,13.68],2.85,3.5,'右牆黑字台北市召會及第12、61、83聚會所。'],
['fins',-1.49,.14,[-5.40,5.4,0],29.5,15,'長邊深灰垂直肋板與金米磚、開放陽台及地面玻璃窗。'],
['garden',-1.13,.10,[-5.80,1.65,9.3],14.0,7.3,'左側深灰圍欄、閘門、狹長植栽帶與巷道。'],
['roof',-.38,1.02,[0,10.8,0],30.3,31,'前端灰色弧形雨棚及長方形屋面，未見屋頂文字。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t12-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
