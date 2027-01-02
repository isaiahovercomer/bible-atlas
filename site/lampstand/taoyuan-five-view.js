import * as T from '../vendor/three/three.module.min.js'
import {taoyuanFive} from './taoyuan-five.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會五會所中壢召會聚會所內壢會所神愛世人主日聚會').catch(()=>{});
const {s:hall}=taoyuanFive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.40,.12,[0,8.2,1.3],16.9,22.2,'2026粉灰細磚與淡黃金屬頂樓、橫招、左端突出版現況。'],
 ['entry',.02,.025,[-.35,2.25,6.85],10.6,4.9,'2017完整左人門及2026銀色格柵，LED可見片段。'],
 ['sign',1.39,.035,[-4.35,9.32,7.55],4.80,7.35,'2026北面白底褪紅直牌桃園市召會五會所。'],
 ['reverse',-1.41,.035,[-4.70,9.3,6.80],6.4,8.8,'2026南面近灰白退色直牌及舊牆痕，未補造原文字。'],
 ['historic',-1.02,.05,[-4.7,9.35,5.6],12.25,11.8,'2009南牆舊名與神愛世人四盒舊牌，非當前外觀。'],
 ['upper',.41,.09,[0,12.6,1.8],13.5,10.5,'1993五層樓，淡黃直紋頂層、灰綠邊、雙向窗棚。'],
 ['context',.48,.12,[2.1,7.15,1.0],19.5,20.0,'105號深色磁磚鄰棟、條紋商家棚不屬103號。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty5-neighbor-105').visible=i===6;hall.getObjectByName('ty5-historic-2009').visible=i===4;hall.getObjectByName('ty5-current-signs').visible=i!==4;hall.getObjectByName('ty5-street-trees').visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
