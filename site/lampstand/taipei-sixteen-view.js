import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixteen} from './taipei-sixteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiSixteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.53,.27,[0,5.3,1.3],17.9,22.0,'三層共享建物；正面名牌與左轉角紅字、右側突出塔身和金屬屋頂遮棚。'],
['entry',.0,.02,[0,2.00,8.4],10.0,5.5,'正面臺北市召會第十六聚會所、下方金字教會聚會所、右深褐雙門、左鐵網窗。'],
['side',-1.18,.04,[-4.1,2.4,7.5],5.9,4.9,'左轉角白底紅字神愛世人、灰磁磚與綠色雨遮。'],
['lane',-1.51,.11,[-4,4.6,-.2],17.5,12.5,'363巷7弄水泥牆、一樓鐵網窗冷氣及上層綠雨遮。'],
['rear',3.04,.16,[0,4.9,-7.5],11.5,16.0,'347巷背面鐵窗與舊遮棚；不認定後門及車庫。'],
['roof',-.50,.86,[0,8.0,0],17.7,20,'三層屋頂灰金屬遮棚與右側突出塔身；尺寸近似。'],
['corner',-.62,.18,[0,4.6,3.2],20,19.5,'嘉興公園旁363巷與7弄轉角；鄰房不當作會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t16-neighbor-context').visible=[6].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
