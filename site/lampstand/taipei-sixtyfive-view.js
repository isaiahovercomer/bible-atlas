import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtyfive} from './taipei-sixtyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十五會所神愛世人').catch(()=>{});
const {s:hall}=taipeiSixtyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.25,.075,[0,6.0,11],29,22,'2025街景：白弧頂、綠色帷幕、紅白橫牌、左側白色雙面直牌。'],
 ['entry',.04,.025,[.05,2.1,11.7],12.5,7.2,'黑石柱、窄深色門位與兩側捲門；門位確切用途及會所專屬入口未核。'],
 ['sign',.02,.015,[0,3.35,12.5],10.7,4.9,'白底紅字台北市召會第六十五會所；右側黃牌為養生館。'],
 ['west',1.04,.025,[-4.27,5.15,12.65],5.0,4.6,'2025年4月左直牌西面白底紅字神愛世人。'],
 ['east',-1.04,.025,[-4.27,5.15,12.65],5.0,4.6,'2025年4月左直牌另一面白底紅字神愛世人。'],
 ['upper',-.22,.15,[0,23,0],30,55,'第一人稱14層共有宿主，上部灰色住宅、帷幕及深色凸陽臺。'],
 ['roof',-.20,1.20,[0,39.5,0],30,32,'未見屋頂宗教招牌；屋面及背面未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t65-gray-arcade').visible=i===0||i===1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
