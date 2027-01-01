import * as T from '../vendor/three/three.module.min.js'
import {taipeiFourteen} from './taipei-fourteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFourteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.32,.20,[-.4,4.8,2.9],29.5,18.8,'義理街52號，二層登記會所、灰綠霧玻璃帶、北端雙面柱式招牌。'],
['entry',.02,.02,[0,2.50,7.3],22.7,8.1,'米粉灰花崗岩騎樓石柱、凹進門窗、灰石階及盆栽。'],
['south',1.10,.02,[-11.07,6.48,8.67],6.2,7.5,'南面白底紅字神愛世人、台北市召會第十四聚會所。'],
['north',-1.10,.02,[-11.22,6.48,8.67],6.2,7.5,'北面白底紅字耶穌是主、台北市召會第十四聚會所。'],
['windows',.00,.06,[0,6.45,6.92],23.5,5.8,'灰綠霧玻璃水平帶、透明玻璃窗與上方高窗。'],
['wave',-1.25,.17,[-10.85,5.25,1.2],18.5,13.9,'北短牆的白灰底藍色波紋、北端低屋另標示。'],
['roof',-.35,.82,[0,8.65,0],28.2,23.5,'灰色金屬山形屋面與高窗帶；未見屋頂文字。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t14-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
