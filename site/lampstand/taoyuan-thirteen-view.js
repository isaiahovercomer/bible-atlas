import * as T from '../vendor/three/three.module.min.js'
import {taoyuanThirteen} from './taoyuan-thirteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會寶慶會所神愛世人耶穌是主韓城餐酒館中國江山永和豆漿自助洗衣').catch(()=>{});
const {s:hall}=taoyuanThirteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.20,.12,[0,27,2],33,71,'中國江山17層共用華廈；會所門牌只在2樓，具體範圍待核。'],
 ['entry',.03,.03,[0,3.1,8.0],18.6,10.7,'可見凹入騎樓、窄銀門與金屬格門；上2樓確切入口不推定。'],
 ['north',-1.20,.01,[-3.76,6.06,11.75],3.5,4.6,'2026北面白底紅字耶穌是主、紅底桃園市召會。'],
 ['south',1.20,.01,[-3.54,6.06,11.75],3.5,4.6,'2015南面神愛世人；2026燈箱仍在，南面完整文字樹遮待核。'],
 ['historic',.15,.05,[.65,4.8,10.0],15.1,8.7,'2015局部復原：橫牌桃園市召會寶慶會所、米色斜雨遮及左舊店背景；非現況。'],
 ['shops',.04,.04,[-1.2,3.1,7.8],29.0,11.5,'2026左側韓城與自助洗衣、右側永和豆漿，皆非會所範圍。'],
 ['context',-.29,.11,[-12.2,8.0,7.4],28.6,23,'左側中國江山藍灰拱門與黑金共用社區門，不是會所入口。'],
 ['upper',.44,.33,[0,48.0,0],30,19,'上層住宅立面及平屋頂；屋頂會所經文未核。'],
 ['bays',.02,.02,[0,28,10.0],27.5,15.8,'米粉磚色、長條凹窗、銀色與綠色欄格；僅外部參考。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),(idx===0&&c.aspect<.7?h*1.23:h)/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("ty13-community-gate").visible=i===6;hall.getObjectByName("ty13-historical-awning").visible=i===4;hall.getObjectByName("ty13-current-ground").visible=i!==4;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
