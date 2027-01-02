import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortySongren} from './taipei-forty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortySongren(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", -0.17, 0.16, [0, 8.6, 2], 11.7, 25.5, "411弄14號3樓名錄址，白方磚與灰突出窗臺。"], ["entry", 0.04, 0.035, [-1.5, 1.65, 6.6], 4.1, 4.7, "14號共用銀門、綠門牌、米灰雨罩和台階。"], ["sign", 0.06, 0.01, [-2.37, 2.14, 6.48], 1.4, 1.5, "14號綠門牌非宗教牌，2025街景早於2026家訊。"], ["stairs", 0.18, 0.08, [-1.44, 0.75, 7], 3.6, 2.5, "三階方磚與金屬扶手，非會所專屬設施。"], ["boundary", -0.08, 0.04, [0, 1.6, 6.5], 11, 5, "相鄰12/10號與左商店區分，未複製信箱和住戶資訊。"], ["host", 0.11, 0.18, [0, 8.9, 2], 10.5, 22, "上層灰白方磚與深框窗，沒有推定三樓戶界。"], ["roof", 0.43, 0.84, [0, 11, 0], 13, 22, "屋頂及背面未核，無可證實宗教牌。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
