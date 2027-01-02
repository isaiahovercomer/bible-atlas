import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtytwo} from './taipei-sixtytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第62/82聚會所神愛世人').catch(()=>{});
const {s:hall}=taipeiSixtytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.25,.075,[0,7.2,10],35,23,'62/82聚會所位於二樓之4；灰綠磚弧形窗、白紅橫牌與雙面直牌。'],
 ['entry',.04,.025,[1.4,2.9,10.5],20,8.2,'一樓全聯及辦公家具、診所是商業背景，共用門廊候選；會所專屬入口未核。'],
 ['sign',.02,.01,[-3.5,4.5,11],11.2,4.6,'白底紅字台北市召會，紅底白字第62/82聚會所。'],
 ['west',1.01,.025,[.54,5.7,11.5],5.8,5.0,'2025年4月58號斜角核實西面白底紅字神愛世人。'],
 ['east',-1.01,.025,[.54,5.7,11.5],5.8,5.0,'2025年4月48號斜角核實東面同樣的神愛世人。'],
 ['upper',-.22,.15,[0,19,0],34,47,'12層及第大廈共有住宅外觀，弧形陽臺及多種窗框，二樓之4戶界未核。'],
 ['roof',-.20,1.22,[0,31,0],34,30,'未見屋頂宗教招牌；屋面及背面未核，不推測。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t62-public-sidewalk').visible=i===0||i===1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
