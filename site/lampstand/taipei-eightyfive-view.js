import * as T from '../vendor/three/three.module.min.js'
import {taipeiEightyfive} from './taipei-eightyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會耶穌是主神愛世人第八十五聚會所').catch(()=>{});
const {s:hall}=taipeiEightyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.38,.12,[0,4.15,1.9],11.3,12.5,'2024年12月雙向街景：黑鐵院門、石柱、雙面牌、可見院內與上方陽臺。'],
 ['entry',.02,.045,[.48,1.45,4.05],8.4,3.65,'黑色裝飾雙開鐵門、10號門牌、左石牆植栽。'],
 ['sign',1.47,.01,[-3.30,2.68,4.35],3.6,5.6,'招牌特寫：白底紅字耶穌是主；立柱牌台北市召會／第八十五聚會所。'],
 ['reverse',-1.44,.01,[-3.30,2.68,4.35],3.6,5.6,'反面招牌特寫：白底紅字神愛世人；同一面雙向立柱牌。'],
 ['passage',.08,.06,[3.0,1.34,3.65],3.6,3.55,'10號門牌右邊另有狹窄通道和隔網；通道用途未核。'],
 ['context',-.4,.15,[-.9,4.4,.3],13.4,12.4,'左方白色綠玻璃立面與紅褐塔體、右鄰房僅作周邊。'],
 ['roof',.19,.4,[0,8.6,-1.4],6.7,5.0,'可見深色鋼板屋頂；沒有已確認的屋頂經文招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('t85-neighbor-context').visible=[0,5].includes(i);hall.getObjectByName('t85-visible-host-facade').visible=![2,3].includes(i);hall.getObjectByName('t85-stone-gate-and-garden').visible=![2,3,6].includes(i);hall.getObjectByName('t85-two-sided-signs').visible=i!==6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
