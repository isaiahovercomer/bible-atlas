import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeven} from './taipei-seven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiSeven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.22,.22,[0,7.0,1.8],28,28,'南京東路5段23巷15弄17號，五層可見共享建物、前庭與鐵門。'],
['entry',.12,.03,[0,1.9,9.2],15,6.6,'地面玻璃門窗、右側三階與扶手、植栽前庭及獨立鄰戶。'],
['sign',.06,.10,[0,2.9,8.4],13,5.8,'白底紅字台北市召會第七聚會所、中央神愛世人，非屋頂招牌。'],
['gate',-.16,.12,[0,1.55,11.75],13.6,5.8,'粉石基座、花紋鐵門、石柱花崗頂及白色球燈。'],
['upper',.14,.13,[0,9.0,7.9],16,15,'四排上層窗格、金屬窗架、綠色遮棚和植栽。戶別未核。'],
['rear',3.02,.13,[0,6.9,-7.7],16,17,'2025年4月背巷灰牆、鐵窗及雨遮，未確認後門。'],
['roof',.32,1.0,[0,12.0,0],22,22,'航照灰色屋頂分區及前緣浪板棚；精確分界待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t7-neighbor-context').visible=[1,5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
