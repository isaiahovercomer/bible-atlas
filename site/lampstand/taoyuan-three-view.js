import * as T from '../vendor/three/three.module.min.js'
import {taoyuanThree} from './taoyuan-three.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會三會所耶穌說我就是道路真理生命極大的奧祕基督與召會').catch(()=>{});
const {s:hall}=taoyuanThree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.48,.14,[.55,6.6,.6],18.2,17.4,'2024金德路外觀，粉綠細磚、紅瓦、經文大牆及轉角金字。'],
 ['entry',.05,.02,[-1.2,1.55,4.72],5.75,3.55,'130門牌、小門、信箱、綠弧棚與矮牆，2024街景。'],
 ['sign',.01,.04,[2.85,9.65,4.84],8.45,7.80,'西面白底紅字約翰福音十四章六節，按2024照片四直欄。'],
 ['side',-1.66,.03,[-6.15,1.91,.05],10.7,4.65,'2018北側石拱金字耶穌是主、藍棚及鐵門；目前深處字樣未複核。'],
 ['corner',-.30,.03,[-3.75,1.55,4.75],5.65,3.6,'2024灰石轉角金字桃園市召會三會所與英文。'],
 ['upper',-.23,.18,[0,10.3,1.0],13.8,8.8,'粉色細磚、階梯狀屋頂紅邊及百葉；無核實屋頂經文字樣。'],
 ['context',.38,.11,[2.0,6.05,.8],21,16.8,'128號鄰棟銀捲門分開呈現，未證實為會所車庫。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty3-neighbor-128').visible=i===6;const e=hall.getObjectByName('ty3-hall-envelope');for(const q of e.children)q.visible=true;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
