import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiLinkou} from './newtaipei-linkou.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiLinkou(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.36,.18,[0,9.6,2],38,32,'前牆金字紅字、青綠玻璃、深凹柱廊、東側高塔與西側紅字。'],
['sign',.04,.025,[-2.7,1.9,15.55],10.5,4.5,'前牆金字新北市召會 第47會所，紅字耶穌愛你；左側人行門。'],
['east',-1.32,.05,[-8.8,15.36,9.65],6.1,6.6,'東側高塔靠麗園路紅色神愛世人，非屋頂牌。'],
['west',1.34,.04,[8.28,10.8,8.85],6.5,5.8,'西側公園轉角紅字耶穌是主，2016年完整可辨、2025年部分樹蔽。'],
['driveway',.43,.08,[5.2,1.96,12.9],8.6,5.9,'右側上層乳白捲門及下層可見捲門，車道內部深度用途待核。'],
['rear',-2.73,.10,[0,9.0,-7],32,26,'忠孝路569巷可見後陽臺、青綠玻璃、銀灰欄門及東側風管。'],
['roof',.5,.77,[0,10.5,0],29,26,'主屋灰米屋頂與東側高塔灰綠微斜冠；未見獨立屋頂經文牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt47-park-context').visible=i===0||i===4||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
