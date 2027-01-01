import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtytwo} from './taipei-thirtytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.55,.34,[0,2.1,1.5],23.5,14,'低座會所轉角、白色山形屋面、綠雨罩與白磚長牆；左藍捲門戶界未證實。'],
['entry',.08,.025,[3.22,1.76,7.85],6.8,4.9,'2025年白底紅字32/57/96/97實牌與灰色雙扇門；96/97現行另址。'],
['address',.75,.05,[4.95,1.83,7.75],3.1,2.1,'3號綠白門牌及溪口街1巷綠牌，轉角白磚矮牆。'],
['canopy',1.30,.24,[5.3,2.0,4.9],6.6,4.4,'1巷側綠色透光雨罩、彎頭鐵欄和白色矮牆。'],
['mesh',1.46,.03,[5.25,1.95,-1.0],9.8,3.9,'1巷長菱形網屏、灰色檐口、白鋼柱及矮牆。'],
['rear',1.33,.10,[5.4,1.8,-6.20],3.9,3.4,'側後淺灰綠浪板、白排水管；鄰棟邊界另列。'],
['roof',.55,.70,[0,2.6,0],23,16,'衛星與街景證實山形斜屋面及側低檐，未見屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t32-neighbor-context').visible=i===0||i===6;hall.getObjectByName('t32-neighbor-blue-shutter').visible=i===0||i===1||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
