import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiLuzhouZhongzheng} from './newtaipei-luzhou.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiLuzhouZhongzheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside", -0.43, 0.13, [0, 7.5, 3.1], 14.5, 24.0, "中正5號獨立銀色門，米黃磚共用宿主。"], ["entry", 0.02, 0.035, [-0.65, 1.5, 6.54], 6.7, 4.5, "深灰石框、銀鏡雙密格門、玻璃磚橫帶。"], ["gold", 0, 0.02, [-0.65, 2.92, 6.45], 4.8, 1.85, "金色蘆洲市召會聚會所，2025實景。"], ["north", -1.21, 0.015, [2.5, 5.75, 7.42], 3.9, 5.3, "北面白底紅耶穌是主、藍直排新北市召會第50會所。"], ["south", 1.21, 0.015, [2.5, 5.75, 7.42], 3.9, 5.3, "南面相同耶穌是主與藍色50會所。"], ["boundary", 0.12, 0.04, [0, 1.8, 6.7], 12.4, 5.6, "右7號紅磚門、左鄰公共門及右側雙風扇空調。"], ["roof", 0.43, 0.68, [0, 9, 1], 13.0, 20.8, "共用上層米黃磚與扇花銀格窗；屋面未核實宗教牌。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
