import * as T from '../vendor/three/three.module.min.js'
import {taipeiEleven} from './taipei-eleven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiEleven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.24,.19,[0,6.35,0],24.0,20.5,'美德街49號十一會所，四個可見層為近似外觀。'],
['entry',-.04,.015,[-6.18,1.65,5.7],5.9,4.6,'南端49號灰石門、紅字神愛世人和混凝土雨棚。'],
['sign',.01,.02,[.55,2.87,5.35],11.3,4.0,'青灰玻璃長帶黑字台北市召會 第十一聚會所與英文。'],
['safety',.09,.02,[5.54,1.51,5.5],5.3,4.5,'北端安全雙門，白雨蓋與紅字安全門口請勿停車。'],
['louver',.05,.04,[6.72,1.85,5.6],3.7,4.3,'北側銀灰百葉及獨立雨蓋。'],
['upper',.01,.12,[-.45,8.2,5.05],18.2,10.2,'灰小磁磚、上層長窗、冷氣、白色欄杆與格柵。'],
['roof',.30,1.08,[0,11.2,0],21,18,'航照屋頂高低不一，未見會所屋頂文字。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t11-neighbor-context').visible=[].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
