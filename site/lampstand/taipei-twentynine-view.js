import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentynine} from './taipei-twentynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentynine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.23,.12,[1,16.0,0],66,51,'文山金融中心9R主體與4R前段，右北端B1門，非整棟會所。'],
['entry',.48,.035,[18.80,4.55,12.9],9.3,12.9,'B1入口正面白波紋紅字、北側轉角經文、白底直牌；右鄰134號商家。'],
['love',.05,.01,[18.55,3.57,12.76],4.3,1.5,'白波紋底紅凸字神愛世人，正面朝主路。'],
['jesus',1.10,.025,[20.52,3.59,11.94],3.2,1.8,'北側轉角白波紋底紅字耶穌是主；不是屋頂招牌。'],
['number',1.38,.04,[16.95,6.76,12.65],2.6,7.9,'原直牌台北市召會，下紅底29/54/95聚會所；現行96/97共址但未補造於牌面。'],
['gate',.08,.03,[18.55,1.85,12.55],4.5,4.3,'弧頂銀灰雙扇門、下直板、綠色雙坡罩及條紋地坪，B1樓梯未核。'],
['rear',2.89,.26,[0,14.5,-2],46,42,'景仁街後立面粉灰細磚、帶狀橫窗；共享商辦及後方設備非會所專屬。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t29-neighbor-context').visible=i===0||i===1||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
