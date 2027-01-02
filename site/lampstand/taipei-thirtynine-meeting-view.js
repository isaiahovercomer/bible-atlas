import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtynineMeeting} from './taipei-thirtynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtynineMeeting(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", 0.08, 0.13, [0, 5.6, 2.5], 15.3, 18.5, "主日9號入口、綠灰共用上層，7號11號為鄰戶。"], ["entry", 0, 0.02, [0.36, 1.6, 5.55], 5.2, 4.5, "米灰小方磚左柱、紅直排會所名稱與銀灰雙門。"], ["sign", 0.03, 0.02, [-1.2, 1.78, 5.85], 1.4, 2.2, "左柱紅字台北市召會，綠色9號門牌。"], ["door", 0.04, 0.02, [0.37, 1.38, 5.45], 3.6, 3.2, "銀灰雙門、密格窗與長把手，室內未核。"], ["boundary", -0.19, 0.04, [0, 1.6, 5.7], 13.5, 4.5, "左7號鐵捲門和右11號黑色入口不是會所設施。"], ["host", 0.08, 0.18, [0, 6.2, 2.4], 11.8, 17.2, "上層灰綠外牆及白框窗，沒有推定住戶或會所占用界線。"], ["roof", 0.4, 0.9, [0, 7, 0], 13, 14, "連棟屋面概略，未見會所屋頂招牌；背面待核。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
