import * as T from '../vendor/three/three.module.min.js'
import {taipeiEighty} from './taipei-eighty.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第八十聚會所').catch(()=>{});
const {s:hall}=taipeiEighty(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.18,.065,[0,7.4,6.5],16,18,'2025年12月：二樓紅白橫牌、弧形窗與共享樓體。'],
 ['entry',.05,.025,[1.5,1.72,6.9],13.5,5.4,'一樓灰金屬門面、黑門及右側共用門；未核會所專屬入口。'],
 ['sign',.04,.035,[2.35,6.0,7.4],7.7,3.2,'白底紅字「台北市召會」、紅底白字「第八十聚會所」。'],
 ['historical',.88,.11,[4.49,5.4,7.4],6.0,5.8,'2022年11月白色紅邊投射直牌，2025未見，文字無法判讀。'],
 ['bay',-.43,.09,[-2.6,7.0,6.9],8.2,9,'左側連續半圓凸窗與右側圓角陽台；屋主與內部不推測。'],
 ['upper',-.20,.15,[0,11.4,4.2],26,27,'本址七層共享華廈，二樓為會所，非整棟。'],
 ['roof',-.35,1.02,[0,14.2,0],33,34,'可見屋頂弧形女兒牆及梯塔；宗教牌、背面與尺寸未證實。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("t80-historical-board").visible=i===3;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
