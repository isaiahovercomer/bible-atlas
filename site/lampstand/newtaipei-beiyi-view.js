import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBeiyi} from './newtaipei-beiyi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBeiyi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.27,.12,[.1,2.0,.28],6.5,7.0,'2023年10月照片：階梯、直牌、白色雙門與平棚；未見完整建物。'],
['entry',-.22,.13,[0,1.26,.55],4.7,4.8,'八道可見水泥階梯、左直桿銀色欄杆、右白牆扶手。'],
['sign',-.22,.02,[-.88,3.15,-.99],2.5,2.9,'左柱白底紅字新北市召會、北宜路會所，依2023年10月照片。'],
['door',.03,.025,[0,2.54,-.86],3.8,3.5,'霧白銀框雙門、兩拉手、幾何氣窗；小藍門牌細字未辨。'],
['courtyard',.53,.34,[0,1.56,-.12],10.3,7.7,'獨立院落照片片段：白柱、地坪、白牆、樹木及覆棚，不代表入口相對位置。'],
['windows',.88,.09,[-1.58,1.38,-.75],5.8,4.5,'院落窗門與淡綠玻璃，依2023年9月照片。'],
['canopy',.58,.94,[0,2.0,-.20],10.2,8.0,'白框架與灰綠半透明覆棚；完整主樓屋面未核實。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('by-entry-photo-scene').visible=i<4;hall.getObjectByName('by-courtyard-photo-scene').visible=i>=4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
