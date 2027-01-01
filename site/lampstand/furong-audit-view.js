import * as T from '../vendor/three/three.module.min.js'
import {furong} from './furong-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=furong(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.49,.075,[-.65,6.55,2.8],14.5,16.8,'實景外觀：淺米色磁磚、淡棕窗下板、兩面紅字凸招牌；不是整棟會所。'],
['entry',-.18,.00,[0,2.0,3.9],10.6,5.1,'招牌下銀灰鐵捲門、左側紅色鐵柵；尚無入口及門內動線確認。'],
['east',.82,.01,[-3.32,5.10,4.58],3.7,4.40,'招牌東面：台中市召會，紅底富榮小區。2024年11月街景可辨。'],
['west',-1.00,.02,[-3.52,5.1,4.58],3.7,4.40,'招牌西面：同樣台中市召會、富榮小區，紅側框及老化米白底。'],
['upper',-.20,.09,[0,10.0,3.6],10.0,8.3,'上層白色曲面陽臺、灰色防盜鐵格、淡棕窗下板及頂部窗帶。'],
['roof',.22,.50,[0,11.1,1.0],12.5,10.8,'屋頂只概略呈現可見窗帶、屋緣，背面及未見部分皆待核。'],
['context',-.42,.09,[0,6.1,3.1],22.5,15.2,'兩側鄰棟與街道僅供定位參照；右側髮廊非富榮小區。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('fr-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
