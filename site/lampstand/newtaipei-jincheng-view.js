import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiJincheng} from './newtaipei-jincheng.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiJincheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.35,.22,[0,18.8,1.3],28,61,'十二層共享樓棟；B1會所只標示街面已核實招牌，不把上方住宅視作會所。'],
['entry',.0,.04,[0,3.1,8.2],21.8,9.0,'白底紅字新北市召會第12聚會所、紅LED、共用信箱與窄捲門；入口內部未核。'],
['west',1.13,.08,[2.02,5.48,10.47],6,5.6,'2024年12月西面紅字白牌神愛世人，首字局部遮樹。'],
['east',-1.15,.08,[2.02,5.48,10.47],6,5.6,'2023年4月東面完整紅字白牌耶穌是主，2025年5月局部仍可見。'],
['side',1.35,.14,[9.6,13.4,0],25.5,45,'永豐路側粉米小磚、外凸鐵籠陽臺、餐飲排風與共用有棚入口。'],
['mingde',-1.0,.20,[-6.0,9.5,1.0],26.5,27.5,'明德路一段側相鄰商用店面與住宅，不視作會所。'],
['roof',.62,.82,[0,34.0,0],31,43,'平屋面與小屋突依航照近似，屋頂未見會所標語。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt12-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
