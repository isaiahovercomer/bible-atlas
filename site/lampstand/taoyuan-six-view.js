import * as T from '../vendor/three/three.module.min.js'
import {taoyuanSix} from './taoyuan-six.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會六會所神愛世人').catch(()=>{});
const {s:hall}=taoyuanSix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.35,.15,[-.25,4.50,1.2],12.2,14.7,'2026三層灰白橫紋外觀、鋁框雨棚、獨立人門及紅字正側牌。'],
 ['entry',.015,.025,[0,1.55,6.10],6.4,3.55,'2026 1號門牌、左寬捲門、右人門、兩電表及藍白圓牌。'],
 ['sign',1.47,.025,[-2.55,6.03,6.30],3.65,5.45,'2026西北面：白底紅字神愛世人。'],
 ['reverse',-1.46,.02,[-2.82,6.02,6.48],3.75,5.55,'2026東南面：白底藍字桃園市召會六會所。'],
 ['historic',1.47,.02,[-2.55,6.03,6.30],3.65,5.45,'2018舊紅字會所名；小側字不補造。'],
 ['open',.025,.02,[-.24,1.31,6.06],6.75,3.65,'2023捲門開啟、淺前廊可見後窗；不是完整室內平面。'],
 ['context',.50,.11,[0,4.60,1.05],17.4,12.4,'左黃牆及右銀捲門為街景脈絡，不視為1號會所所有單元。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty6-yellow-neighbor').visible=i===6;hall.getObjectByName('ty6-right-neighbor').visible=i===6;hall.getObjectByName('ty6-current-sign').visible=i!==4;hall.getObjectByName('ty6-2018-sign').visible=i===4;hall.getObjectByName('ty6-2023-open-entry').visible=i===5;hall.getObjectByName('ty6-left-wide-shutter').visible=i!==5;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
