import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiWugu} from './newtaipei-wugu.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiWugu(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.42,.18,[0,22,1],44,64,'16號白方磚商辦及半圓藍玻璃；7樓會址，不等於整棟。'],
['windows',-.35,.08,[-4.7,28,12],15,30,'半圓弧玻璃窗帶、白方磚、金屬窗框；實際7樓戶界未核。'],
['entry',-.23,.04,[-7,2.2,14.2],10,6.8,'2024/2025年拱形雨棚及兩捲門；未證實為會所專屬出入口。'],
['side',-1.57,.05,[-13.0,2.7,0],28,8.3,'南側巷弄灰白拼花牆、圓洞、扇形鐵欄及公共通道。'],
['arch',.16,.05,[16.6,3.0,13.6],11.5,8.8,'麗寶新圓山公共住宅拱門，不屬於會所專用入口。'],
['approach',-.52,.15,[-1,2.5,15.7],30,14,'前側黑白方格步道、公共植栽與捲門。'],
['roof',.58,.85,[0,32,0],42,48,'屋面無可辨會所宗教牌；未核法定層數與背面。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt49-neighbor-context').visible=i===4||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
