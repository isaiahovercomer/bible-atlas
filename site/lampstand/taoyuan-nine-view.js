import * as T from '../vendor/three/three.module.min.js'
import {taoyuanNine} from './taoyuan-nine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會九會所中原學生中心').catch(()=>{});
const {s:hall}=taoyuanNine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.43,.12,[0,8.9,3.0],20.0,25.0,'六層共用公寓、綠框突出窗與中原學生中心；一樓為會所。'],
 ['entry',.035,.09,[.7,1.89,10.0],9.3,4.4,'右中不鏽鋼人行門、兩側矮磚牆及後方格門；不等同車庫。'],
 ['sign',-1.13,.025,[-6.04,5.75,11.12],3.7,5.45,'西側白底紅字桃園市召會九會所、頂部紅圓標誌。'],
 ['reverse',1.24,.025,[-6.04,5.75,11.12],3.7,5.45,'反向街景文字褪色，按現狀保留近白面。'],
 ['student',.02,.04,[1.0,5.29,7.9],5.4,3.3,'中央二樓凸窗外紅字中原學生中心及米灰欄格。'],
 ['canopy',-.43,.25,[0,2.22,10.4],15.5,5.7,'細銀肋拱綠雨棚、菱格圍欄與方磚庭院。'],
 ['context',.48,.12,[3.8,9.0,2.0],26.0,24.0,'43號鄰棟的入口和斜坡均不屬41號會所。'],
 ['upper',-.40,.20,[0,15.9,1.5],16.5,7.4,'上層青綠凸窗與米色方磚壓頂；屋頂文字未證實。'],
 ['side',-1.36,.11,[-6.35,9.0,.5],17.5,21.3,'左側成排凸窗與欄格；私人單元配置未知。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty9-neighbor-43').visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
