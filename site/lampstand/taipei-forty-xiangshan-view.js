import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyXiangshan} from './taipei-forty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyXiangshan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", -0.1, 0.11, [0, 3.0, 3.8], 11, 6.7, "象山9號白簷與木格門、白色英文招牌。"], ["entry", 0.02, 0.035, [0.12, 1.46, 4.68], 6.8, 4.45, "獨立木格半霧玻璃雙門，左木格窗與右木百葉。"], ["sign", 0.06, 0.01, [1.9, 3.36, 5.10], 5.2, 3.0, "白草寫Jesus loves you、黑字台北市召會第40會所。"], ["address", 0.07, 0.025, [1.73, 1.2, 4.5], 1.9, 2.65, "NO.9與白燈、黑色咖啡豆/可頌/杯子蛋糕造型。"], ["ramp", -0.18, 0.2, [0.52, 0.45, 5.3], 4.1, 2.75, "木斜坡道與公共巷弄，非汽車入口。"], ["boundary", 0.13, 0.07, [0, 1.6, 4.7], 13.5, 5.5, "左藍磚銀捲門、右公寓拱棚及相鄰住戶分開。"], ["roof", 0.36, 0.47, [0, 6.4, 1.5], 13, 16.5, "上層為共用住宅，未確認屋頂宗教牌及背面。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
