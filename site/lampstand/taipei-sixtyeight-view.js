import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtyeight} from './taipei-sixtyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSixtyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.08,.13,[0,2.4,0.5],7.3,9.8,'2026年5月照片：庭院盡頭低層白紅雙行燈箱，兩側住宅是背景。'],
 ['entry',.06,.13,[0,1.0,8.4],6.7,3.6,'2018年巷口：銀色豎格門、紅字私有土地，中央步行通道。'],
 ['sign',.03,.035,[0,2.75,-2.76],6.6,3.1,'2026年5月兩張現場照：白底紅字台北市召會／第六十八會所。'],
 ['west',-.34,.15,[-1.6,3.0,0],5.5,7.5,'左側住宅、鐵格陽臺和簷下背景，不算會所獨有範圍。'],
 ['east',.32,.09,[2.05,1.9,.4],4.3,5.4,'右側灰色立面、玻璃門、鐵格窗與長雨棚。'],
 ['upper',-.02,.50,[0,1.5,1.2],7.2,14,'盆栽、銀色門、庭院；不複製照片中的人物、車牌或 QR。'],
 ['roof',-.12,1.14,[0,3.0,-2.6],7.2,11,'低層灰綠三角山牆；未見屋頂經文牌，精確尺寸與背面待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
