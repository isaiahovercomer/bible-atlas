import * as T from '../vendor/three/three.module.min.js'
import {taipeiFiftythree} from './taipei-fiftythree.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第53・73會所').catch(()=>{});
const {s:hall}=taipeiFiftythree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.25,.065,[0,5.5,8.1],21.5,15.4,'2023年9月直接核對：53・73同一入口、石材突簷、青綠玻璃門及兩邊窗。'],
['entry',.04,.025,[-.12,1.65,9.61],9.7,5.4,'中央四片青綠框玻璃門、黑色1號小牌、淺石階與磨砂帶。'],
['sign',.02,.015,[-.20,3.58,10.85],9.3,3.6,'2023年9月紅粉浮字白邊：台北市召會第53・73會所；不是屋頂招牌。'],
['windows',-.24,.04,[2.4,3.23,9.75],17.7,7.8,'兩邊青綠磨砂窗、灰斑點石材及上方白鐵網；內部未核。'],
['park',.28,.13,[0,4.0,11.2],27,21,'公園側照片及社區環景：磚鋪步行廣場與樹、綠籬；非車行入口。'],
['upper',.28,.12,[0,19.6,0.6],25,55,'1號13層共用國宅宿主，只有門面證實為會所；高層細節為概略。'],
['roof',-.43,.86,[0,38.5,0],26,31,'屋頂比例依衛星及13層旁證；沒有可核實的屋頂宗教牌或車庫。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t53-garden-plaza-context').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
