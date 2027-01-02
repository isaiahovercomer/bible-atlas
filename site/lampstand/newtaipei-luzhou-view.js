import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiLuzhou} from './newtaipei-luzhou.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiLuzhou(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", -0.35, 0.16, [0, 11, 2], 34, 34, "7層永樂33號共用華廈，B1會所在中間窄入口。"], ["entry", 0.03, 0.02, [-3, 1.7, 9.47], 4.5, 4.6, "窄凹銀格入口，未核地下階梯及室內。"], ["matthew", -0.44, 0.02, [-3.16, 4.5, 9.99], 3.8, 3.8, "正面白底紅直排馬太11:28經文牌，2020街景。"], ["west", -1.1, 0.03, [-1.92, 4.1, 10.62], 4.4, 4, "一面白紅神愛世人、黑LED、紅白50會所與藍電話。"], ["east", 1.1, 0.03, [-1.92, 4.1, 10.62], 4.4, 4, "另一面亦神愛世人，非任意更換經文。"], ["boundary", -0.16, 0.05, [0, 2.4, 9.8], 25, 8.2, "左樂澄牙醫和右35號商戶，非會所設施。"], ["roof", 0.4, 0.83, [0, 15, 0], 34, 31, "7層宿主屋面概略，未見屋頂宗教牌。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
