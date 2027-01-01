import * as T from '../vendor/three/three.module.min.js'
import {dajia} from './dajia-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=dajia(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.40,.06,[0,6.5,-.15],8.9,16.8,'2026年5月｜197號單戶四個可見樓層，綠磁磚、兩面直招與白色鐵皮上層。'],
['entry',-.10,.01,[0,2.00,1.2],6.0,6.2,'藍波紋棚、深藍框玻璃簾窗與右側單扇退縮門，非鄰戶大捲門。'],
['east-sign',-1.13,.07,[2.05,6.28,1.40],4.3,6.4,'東側：紅字台中市召會、紅底大甲會所，2026年較褪色。'],
['west-sign',1.08,.07,[2.05,6.28,1.4],4.3,6.4,'西側：同樣紅白直招；2026年5月另一側照片可辨。'],
['upper',-.12,.19,[0,10.35,.45],5.6,7.2,'最上層白色直紋鐵皮、左灰窗右白方格；下方米灰橫帶和綠窗。'],
['verse',-.12,.03,[0,4.02,.51],5.9,4.3,'神愛世人橫招在入口上方，不在屋頂；2019/2022年原色較鮮明。'],
['context',-.16,.06,[2.2,5.90,0],19.8,16.2,'左195號與右199/201號各自獨立，五福街口斑馬線與號誌作參照。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('dj-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
