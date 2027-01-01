import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiMinle} from './newtaipei-minle.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiMinle(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.60,.14,[0,6.5,1.9],23.3,20.7,'四層轉角灰牆及淡綠浪板屋面；底層粉磚、正門與北面橫牌。'],
['entry',.01,.015,[-.25,2.0,6.10],10.5,5.8,'雨遮下名牌、左2門牌、銀灰捲門、低台階及右側窗欄冷氣。'],
['sign',-1.30,.055,[-3.70,4.05,6.9],6.6,5.8,'北面白底紅字耶穌是主，下方新北市召會 永和區民樂會所。'],
['southsign',1.23,.07,[-3.45,4.05,6.9],7.5,6.0,'南面白底紅字神愛世人，下方相同會所名；同一塊凸出橫牌。'],
['northwall',-1.44,.10,[-3.70,6.45,.10],17.8,17.8,'47巷北側底層粉磚、長鐵窗、轉角兩台冷氣及上層花式窗格。'],
['windows',-.10,.14,[0,7.20,6.30],11.9,13.6,'西面奶白花式窗籠、綠籠、上方深灰斜網格，外牆灰色。'],
['roof',.60,.96,[0,10.8,0],17.8,15.8,'淡綠浪板屋面及局部加蓋約略；東後側受鄰房遮擋，未見屋頂牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt26-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
