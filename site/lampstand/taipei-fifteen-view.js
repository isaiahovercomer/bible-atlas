import * as T from '../vendor/three/three.module.min.js'
import {taipeiFifteen} from './taipei-fifteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFifteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.24,.26,[0,19,3.7],40.5,64.0,'全美大樓五樓會所，前11層、後12層，屋突不當作主體13層。'],
['entry',.02,.03,[0,3.2,19.8],30.6,9.5,'街面白色眼科與眼鏡行等其他商家，不是會所入口。'],
['sign',.0,.01,[0,14.0,20.1],29.7,8.2,'五樓紅底白字「我們乃是傳基督耶穌為主」，2024年12月完整確認。'],
['led',.17,.03,[8.1,14.0,20.1],12.7,5.2,'紅牌右方黑底紅色LED跑馬燈，內容動態不臆造。'],
['rear',3.02,.19,[0,19.5,-8.0],39.0,62.0,'後側灰色陽臺、白短欄、玻璃窗和冷氣；未見會所標語。'],
['lane',3.03,.10,[0,4.2,-20.1],36.5,13.1,'後方170巷5弄開放停車空地及公共出入口，未確認專用入口。'],
['roof',.62,.76,[0,32.8,0],45.0,49.0,'前後高度不同，中央屋突，白灰平屋頂與後側小綠構築。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t15-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
