import * as T from '../vendor/three/three.module.min.js'
import {taipeiXinjiBuilding} from './taipei-xinji-building.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會信基大樓臺灣福音書房星展銀行出口入口城市車旅').catch(()=>{});
const {s:hall}=taipeiXinjiBuilding(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.56,.12,[-1.0,50.5,0],63,139,'22層藍綠帷幕與米灰石帶，6／106及書房、總執事室共址；鄰棟為背景。'],
['entry',.08,.025,[3.5,7.20,22.4],34,20,'信義路北面主入口：藍信基大樓圓弧轉門、左星展銀行及右大型圓X形窗。'],
['bookroom',-1.43,.04,[-20.1,7.5,10.2],22.5,18.5,'東側書房綠底白字橫直牌、圓X形窗、四柱紅環廣場。2026年7月及12月照片。'],
['blue-sign',.48,.015,[19.45,3.65,24.8],6.1,9.2,'2025年2月西北側獨立藍底白字台北市召會、金屬立柱及灰石底座。'],
['garage',2.20,.045,[32,2.00,-33.9],14.8,8.0,'450巷11號：共用公共停車場，黃黑棚牌左出口右入口、綠色坡道；不是主入口。'],
['upper',-.60,.12,[0,50.0,0],55,125,'市志地上22層地下5層、約99m；3F六會所、8F一○六、4F展覽館、B2會場。'],
['roof',-.45,.90,[0,96.0,0],53,67,'屋頂與北面上方凹框依2025實景；未見可核宗教經文牌，不補造。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('xj22-public-context').visible=i===0;hall.getObjectByName('xj22-shared-garage').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
