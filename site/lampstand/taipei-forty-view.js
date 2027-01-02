import * as T from '../vendor/three/three.module.min.js'
import {taipeiForty} from './taipei-forty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiForty(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", 0.19, 0.16, [0, 11, 1], 24, 33, "灰綠方磚共用宿主，官方主日列322號5樓。"], ["entry", 0, 0.025, [-5.7, 1.6, 7.3], 3.8, 4.7, "322號左側狹公共門及紅白門牌，非會所專屬入口。"], ["windows", 0.08, 0.06, [0, 12, 7], 16, 16, "灰綠方磚、深色框窗與銀格欄；不推定五樓戶界。"], ["shops", 0.05, 0.03, [0, 2.3, 7.6], 17, 5.6, "沿街上宇林與珍煮丹等為商戶，不是會所牌。"], ["stair", -0.4, 0.13, [-6.75, 13, 4], 6, 19, "白磚樓梯窗與格欄，為公共宿主。"], ["host", -0.27, 0.17, [0, 11, 1], 24, 33, "連棟住商宿主的外貌，不重建室內。"], ["roof", 0.38, 0.86, [0, 15, 0], 25, 25, "屋頂沒有可辨宗教招牌，後側未核。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
