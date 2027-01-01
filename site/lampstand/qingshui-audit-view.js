import * as T from '../vendor/three/three.module.min.js'
import {qingshui} from './qingshui-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=qingshui(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.53,.10,[0,6.0,-.55],8.6,15.4,'2024年9月｜31號三層封閉樓面、屋頂開放棚，雙紅白招牌。'],
['entry',-.12,.01,[0,2.05,1.05],6.4,6.5,'黑色玻璃與紗門、右側橢圓孔捲門、藍色31號牌，綠弧雨棚。'],
['east-sign',-1.03,.08,[2.35,6.62,1.45],4.4,6.1,'東側：紅字台中市召會、下方白字清水會所，頂端圓飾。'],
['west-sign',1.04,.08,[2.32,6.60,1.45],4.4,6.1,'西側：相同紅白招牌，兩面皆有2024街景佐證。'],
['roof',-.10,.25,[0,10.97,.25],6.2,4.9,'屋頂開放式遮棚、紅白神愛世人橫牌；2022原色較清楚。'],
['upper',-.15,.10,[0,6.75,.50],5.7,7.2,'二樓三具冷氣、上層左一具，大面灰金屬窗及黃綠細磁磚。'],
['context',-.12,.08,[0,6.8,0],17.0,17.7,'左29號雙捲門與外露陽臺、右33號粉色拱窗列屋，均非會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('qs-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
