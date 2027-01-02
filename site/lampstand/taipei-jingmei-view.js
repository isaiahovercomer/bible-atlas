import * as T from '../vendor/three/three.module.min.js'
import {taipeiJingmei} from './taipei-jingmei.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會耶穌是主神愛世人第八十八聚會所').catch(()=>{});
const {s:hall}=taipeiJingmei(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.26,.10,[0,2.58,2.55],9.25,6.8,'2025年1月正面：砂色石面、拱門、藍帶玻璃門、LED與上方通風百葉。'],
 ['entry',.015,.01,[-1.05,1.72,3.02],4.9,3.65,'1-10號公開入口、灰白石柱邊、半降捲門；地下樓平面未核。'],
 ['sign',.03,.01,[-1.37,3.06,3.12],4.7,1.7,'2025年1月：LED點陣照片字樣無法清晰辨讀，不補造完整招牌。'],
 ['fragment',.03,.01,[-1.82,3.06,3.12],2.25,1.35,'2024年12月照片見橙黃神愛世片段，餘字裁切；非完整字串。'],
 ['alley',1.40,.08,[4.18,2.08,.25],6.2,4.8,'2022年3月側巷長窗與低水泥界牆；鄰房獨立。'],
 ['context',.18,.13,[-.1,8.03,1.5],12.6,18.0,'上方住宅與左側店舖、右鄰房只作周邊示意。'],
 ['history',.12,.075,[0,2.58,2.55],9.25,6.8,'2017年5月原入口：同樣雙門藍帶與石柱，尚無現有LED。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('tj-residential-host').visible=[0,5,6].includes(i);hall.getObjectByName('tj-led-panel').visible=i!==6;hall.getObjectByName('tj-led-2024-fragment').visible=i===3;for(const q of hall.getObjectByName('tj-led-panel').children)if(q.name==='tj-led-faint-dots')q.visible=i!==3;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
