import * as T from '../vendor/three/three.module.min.js'
import {taoyuanEight} from './taoyuan-eight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','耶穌是主神愛世人蘆竹召會聚會').catch(()=>{});
const {s:hall}=taoyuanEight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.26,.12,[1,22,3],35,51,'14層粉棕方磚、青綠窗帶的大企業家大廈；會所位於5F之1。'],
 ['entry',.91,.06,[12.7,2.9,9.8],12.5,7.7,'銀行與鄰棟車行之間的共用通道；實際5F之1門未證實。'],
 ['sign',.015,.015,[0,14.32,13.6],25.5,5.0,'五樓左側淡金耶穌是主，右側米白神愛世人，各四扇窗。'],
 ['side',1.45,.03,[11.7,14.32,-7.0],12.0,5.0,'右側五樓白圓與蘆竹召會聚會；尾字因鄰棟遮蔽未核實。'],
 ['bank',.02,.04,[.3,3.1,13.7],23.8,7.0,'華南銀行紅白招牌及玻璃門是銀行入口，不是會所。'],
 ['upper',.4,.22,[0,40.8,0],32.0,16.0,'平頂及後部退縮輪廓；無已核實屋頂經文字。'],
 ['context',.57,.10,[7.0,20.9,3.2],48.0,49.0,'右方Lexus/Toyota獨立玻璃車行，車道不得視為會所車庫。'],
 ['jesus',.015,.015,[-8.24,14.32,13.6],5.7,3.1,'正面左側淡金耶穌是主，按窗格分字。'],
 ['love',.015,.015,[6.18,14.32,13.6],5.7,3.1,'正面右側米白神愛世人，按窗格分字。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty8-showroom-neighbor').visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
