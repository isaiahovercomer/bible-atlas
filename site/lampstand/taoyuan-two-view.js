import * as T from '../vendor/three/three.module.min.js'
import {taoyuanTwo} from './taoyuan-two.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會二會所神愛世人').catch(()=>{});
const {s:hall}=taoyuanTwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.62,.12,[0,5.8,1.6],17.2,17.9,'2025三號院門與2026灰藍停車牆、米磚樓身、雙色直招。'],
 ['entry',.02,.025,[-3.05,1.55,4.65],4.75,3.65,'灰磚門柱、金屬格窗、圓燈、粉3號牌、信箱與可見開放院落。'],
 ['sign',-1.48,.01,[5.2,5.90,3.35],3.75,6.05,'北面白底褪色紅字桃園市召會二會所；2024北牆僅見灰綠神愛世片段。'],
 ['reverse',1.47,.01,[5.6,5.90,3.35],3.75,6.05,'南面白底藍字桃園市召會二會所、牆上紅色立體神愛世人。'],
 ['parking',.02,.03,[2.05,1.7,4.24],6.6,4.25,'2026停車棚、灰藍牆兩窗與兩冷氣機，未證實封閉車庫。'],
 ['upper',.30,.08,[.02,9.15,1.3],12.7,8.3,'上部細磚、綠小雨棚、紅框通風窗；無已證實屋頂經文。'],
 ['context',.60,.10,[1.8,5.35,1.7],18.8,15.5,'2號店面和其上住宅只作鄰棟示意，不屬3號會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty2-neighbor-2').visible=i===6;const e=hall.getObjectByName('ty2-hall-envelope');for(const q of e.children)q.visible=![2,3].includes(i);hall.getObjectByName('ty2-name-signs').visible=true;for(const q of hall.getObjectByName('ty2-name-signs').children)if(q.name==='ty2-projecting-sign-ladder-brace')q.visible=![2,3].includes(i);yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
