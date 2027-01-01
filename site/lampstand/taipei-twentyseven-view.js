import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentyseven} from './taipei-twentyseven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentyseven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.29,.18,[0,16.2,.8],38,51,'市府12R/13R共享高樓及廊下入口，依照片及街景近似；2018年入口現況待核。'],
['entry',.05,.015,[-1.40,2.50,11.2],10.0,6.5,'2018年9月照片：藍底白字台北市召會、左白藍圓徽，右側小字模糊不猜。'],
['scripture',1.20,.10,[-6.65,4.90,11.18],4.9,5.6,'2018年10月左突出白底紅字神愛世人，下方藍條字未辨；另一面未核。'],
['door',.12,.035,[-1.25,1.63,10.6],9.6,4.7,'2018年照片見後退玻璃門、方柱、淺階及花盆，室內與現況待核。'],
['court',.41,.22,[-1.5,1.75,12.5],17.9,11.8,'黃灰鋪面、深色分帶及低邊牆，社區廣場非會所專屬。'],
['neighbor',.30,.07,[3.70,2.47,10.9],15.9,7.4,'右側相鄰藍牌、黃方框商家與會所分開，店名未辨。'],
['host',-.63,.40,[0,18.0,0],38.5,49,'政府12R/13R共享宿主，2025路側窗口近似；不是會所專屬地上樓層。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t27-neighbor-context').visible=i===0||i===3||i===4||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
