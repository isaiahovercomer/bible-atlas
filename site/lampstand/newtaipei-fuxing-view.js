import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiFuxing} from './newtaipei-fuxing.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiFuxing(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.32,.105,[0,7.5,2.1],22.2,22.7,'西北正面、右南西轉角；左42號門及會所鐵捲門，五可見層。'],
['entry',.01,.035,[-.65,2.4,6.45],11.2,5.8,'會所橫牌、銀鐵捲門紅字右至左耶穌是主、左銀格門42號。'],
['sign',-.80,.06,[3.5,6.5,7.9],10.0,7.6,'東北面米白底紅字耶穌是主，下方新北市召會、永和區、復興會所三列。'],
['swsign',1.23,.07,[4.3,6.5,7.1],10.0,8.1,'西南面褪紅字神愛世人；相同會所三小直列，非屋頂牌。'],
['side',1.42,.10,[4.2,6.9,.45],18.2,19.3,'西南灰牆、三台冷氣、銀門綠棚及灰綠磚框，非確認會所專用側門。'],
['windows',-.07,.12,[.1,8.0,6.45],11.7,14.4,'灰梯間突出窗、二樓大鐵籠及紅磚花台、綠色窗籠與屋沿。'],
['roof',.65,.94,[0,12.7,0],18.5,17.7,'淡綠浪板屋面依航照概略；後側23巷鄰棟遮擋。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt25-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
