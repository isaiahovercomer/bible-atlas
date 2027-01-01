import * as T from '../vendor/three/three.module.min.js'
import {shizheng} from './shizheng-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=shizheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.48,.36,[-1.8,21.8,2.9],41,56.8,'劍橋企業共享商辦，12層樓身與圓紅屋頂；11樓會所戶別未核。'],
['entry',-.08,.01,[-3.5,2.1,12.9],23,6.5,'大容東街公共入口、玻璃門與階梯，黃招牌為其他租戶，非會所招牌。'],
['corner',.73,.16,[6.5,18.8,9.0],33,47,'大墩十八街轉角連續玻璃窗帶、獨立垂直玻璃與尖塔；藍招牌為診所。'],
['side',1.35,.11,[4,19.6,0],35,45,'沿大墩十八街側面玻璃帶、灰色柱列及騎樓；車庫入口實際動線待核。'],
['upper',.15,.07,[0,34.0,4.7],32,22,'上部藍灰玻璃及左側淺色磁磚塔；官方列11樓，不推定整層使用。'],
['roof',.31,.83,[0,39.5,1.0],33,31,'航照可見紅色圓屋頂、中央四角採光頂、綠色與紅色屋面，以及左方方塔。'],
['context',.32,.15,[0,18.0,7.0],50,55,'大容東街、黎明溝支線及大墩十八街相對位置為環境示意。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('sz-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
