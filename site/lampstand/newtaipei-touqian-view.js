import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiTouqian} from './newtaipei-touqian.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiTouqian(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.32,.22,[0,39,0],55,104,'駅森19樓共享宿主；58會所位於408號2樓，入口朝福美街。'],
['entry',-.01,.02,[-13.0,2.6,13.9],6.7,7,'2026官方近照：棕白58牌位於郵局下方左側窄門，非右側郵局玻璃門。'],
['sign',.01,.01,[-13.1,2.92,14.05],1.85,1.65,'棕底白字新北市召會、58會所，下方窄門；右側英文依官方照片。'],
['garage',.02,.02,[0,3.1,13.8],35.5,8.3,'東側：左郵局及58入口、中央自助郵局、右獨立車道與公用門；非召會所有。'],
['west',3.14,.06,[0,4.7,-13.9],36,13,'西側思源路棕黑社區柱、桃紅義美、玻璃門及寬廣鋪面；非專屬會所入口。'],
['upper',-.22,.16,[0,43,4],45,72,'灰白豎肋、深灰橫格、深色窗與陽臺：19層共同建築，未將二樓整層標成會所。'],
['roof',-.32,.63,[0,56,0],55,67,'兩街上仰未見會所屋頂招牌，衛星資料過舊；屋頂平面及未見細部以示意。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt58-neighbor-context').visible=false;hall.getObjectByName('nt58-street-trees').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
