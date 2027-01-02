import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtyeight} from './taipei-thirtyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.12,.12,[0,18.3,1],58,58,'忠孝金銀大樓12層共用宿主，七樓會址；深灰玻璃幕牆，低層實景褪紅招牌。'],
['entry',.04,.02,[4,2.75,11.4],10.4,6.2,'藍底白字忠孝金銀大樓及金屬150/152地址、共用玻璃入口。'],
['sign',.10,.02,[10,5.0,11.8],6.0,3.4,'白米底褪紅字台北市召會第三十八會所、下方綠底華山開心教室。'],
['door',.025,.01,[0,1.65,.10],3.8,3.3,'2026年7月公開照片：七樓銀灰玻璃雙門與長把手、HALL 38字樣；其餘室內未核。'],
['shops',-.12,.03,[-3,3.5,11.5],28,10,'左爭鮮、右鬍鬚張、藍色華碩招牌均屬其他使用者，不表示整樓是會所。'],
['rear',2.83,.13,[0,18,-6],50,55,'杭州南路一段6巷可見宿主後方淺灰水平帶、深窗列和空調；底層待核。'],
['roof',.45,.80,[0,24,0],48,48,'衛星可見灰屋面與水槽，未見可辨屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t38-site').visible=i!==3;hall.getObjectByName('t38-7f-door-detail').visible=i===3;hall.getObjectByName('t38-neighbor-context').visible=i===0||i===4||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
