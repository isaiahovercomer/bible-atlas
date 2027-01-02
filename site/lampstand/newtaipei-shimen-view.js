import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiShimen} from './newtaipei-shimen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiShimen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.29,.47,[0,1.7,12.2],49,52,'41之2公布地址外觀：主悅餐廳、公開車道、左停車及右庭園；聚會空間未核。'],
['entry',.02,.05,[0,2.0,11.0],19.1,8.4,'2026年4月餐廳近照：左開口紅墊、銀框窗及米色地磚，非已核聚會入口。'],
['sign',.02,.05,[0,4.18,10.3],11.0,5.8,'三角米黃山牆紅字主悅為餐廳商業標誌，沒有可辨宗教招牌。'],
['gate',.02,.09,[-1.9,1.1,27.85],15.0,5.8,'2024年2月公開車道：銀網門、綠底白字商業牌及青綠圍欄。'],
['parking',-.28,.72,[-9.4,.2,17.3],26,27,'左側水泥停車區與白線停車位；公開同址背景，實際聚會位置未核。'],
['garden',.78,.38,[8.3,.2,18.0],26,24,'右側庭園、紅綠植物與可見樹木，位置和尺寸為實景近似。'],
['roof',.34,.80,[0,2.0,1.5],26,29,'灰雙坡金屬屋面、米黃山牆，沒有可辨宗教屋頂招牌；後側未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt57s-public-site-context').visible=i===0||i===3||i===4||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
