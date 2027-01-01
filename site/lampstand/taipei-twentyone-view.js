import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentyone} from './taipei-twentyone.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentyone(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.22,.11,[0,8.55,2.4],25.6,25.6,'5R連棟公寓、6R局部梯間；底層4、6號會所橫牌，其他樓層未核實。'],
['entry',.01,.02,[-.22,4.04,8.72],14.3,6.0,'左神愛世人，中台北市召會第21聚會所，右耶穌是主；白底紅字。'],
['doors',.01,.03,[-.30,1.77,8.2],15.0,6.0,'中央玻璃磨砂帶，左右銀灰水平格門，上方百葉，灰雨棚與下垂綠藤。'],
['west',.78,.12,[3.0,7.3,4.0],23.0,21.5,'西側粉褐色梯間及8號鄰接住宅；側牆受遮擋，無法辨別室內。'],
['east',-.74,.12,[-2.7,7.3,4.0],23.0,21.5,'東側2號是另一教會，與本模型區別；僅建4、6號可見立面。'],
['windows',.01,.10,[-.35,9.4,8.4],14.7,13.2,'二樓鐵籠、三樓綠棚左籠與右凸窗、四樓欄杆、五樓深灰窗與雨遮。'],
['roof',.53,.99,[0,13.6,0],25.0,23.0,'灰色銀色屋面依航照近似，6R梯間；沒有確認的屋頂會所牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t21-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
