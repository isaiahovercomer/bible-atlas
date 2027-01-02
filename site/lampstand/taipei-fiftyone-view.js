import * as T from '../vendor/three/three.module.min.js'
import {taipeiFiftyone} from './taipei-fiftyone.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','耶穌是主神愛世人台北市召會第五十一聚會所').catch(()=>{});
const {s:hall}=taipeiFiftyone(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.68,.12,[0,10.1,0],27,31,'8號2樓與10號地圖差異；共享宿主，雙面突出牌，不是屋頂牌。'],
['entry',.15,.03,[-3.17,1.72,7.28],12,5.8,'棕瓷磚共用梯間玻璃門、信箱；10號一樓公司和花圃分開。'],
['west-sign',1.48,.025,[-5.65,4.64,8.20],4.0,4.3,'2025年西面：褪紅底米白字耶穌是主、底部紅字台北市召會／第五十一聚會所。'],
['east-sign',-1.48,.025,[-5.65,4.64,8.20],4.0,4.3,'2025年東面：米粉褪色神愛世人，不使用2018原色。'],
['historic',-1.48,.025,[-5.65,4.64,8.20],4.0,4.3,'2018年12月東面原紅底白字神愛世人，歷史視角。'],
['upper',.22,.15,[0,13.3,3.2],16.5,18.3,'二樓長菱形鐵網；上層外凸綠鐵網、白框和玻璃窗；7樓比例有10號交易旁證。'],
['roof',-.43,.8,[0,20.0,0],21,24,'共享宿主屋面為估計，沒有已核實的屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t51-neighbor-context').visible=i===0;hall.getObjectByName('t51-historical').visible=i===4;hall.getObjectByName('t51-east-faded-scripture-plane').visible=i!==4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
