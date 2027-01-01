import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiJianguo} from './newtaipei-jianguo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiJianguo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.20,.20,[-5.9,5.9,1.2],27.0,20.8,'官方12號在右，左側為14號地標所在相接公寓；四層與頂棚為實景近似。'],
['entry',.13,.025,[.0,1.60,7.25],9.5,5.0,'右側12號對應綠弧棚、霧白窗、菱形鐵窗及左紅色共用門。'],
['canopy',.30,.28,[.1,3.4,7.1],10.4,6.5,'12號弧形綠棚、二樓白色細菱格凸窗；未核實專屬範圍。'],
['neighbor',.12,.06,[-9.2,1.63,7.05],14.9,6.2,'左側相接14號地標灰棚、方格鐵門與部分實板捲門；不歸為12號。'],
['door',-.27,.07,[-2.6,1.55,7.0],7.8,4.6,'紅色共用門、信箱及前方銀灰扶欄；未證實為會所專屬入口。'],
['balconies',.12,.16,[-5.7,7.4,6.1],22.5,13.4,'米灰磁磚、褐紅分隔牆、左右不同鐵窗，四層可視樓層。'],
['roof',.42,1.04,[-5.7,10.4,0],25.5,19.3,'頂棚色差及相接輪廓，無可確認屋頂招牌；後方不臆造細節。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('jg-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
