import * as T from '../vendor/three/three.module.min.js'
import {changan} from './changan-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=changan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.40,.105,[-1.3,7.85,-.08],15.5,19.0,'2025年10月街景：五個可見樓層，米白與橘紅磁磚，右側雙面直招。'],
['entry',-.05,.015,[-.10,1.82,.42],10.3,5.2,'2號門牌在兩扇捲門之間；窄扇灰色，寬扇銀灰；左鄰停車通道獨立。'],
['ne-sign',1.26,.04,[4.38,5.98,1.75],4.9,6.8,'東北來向可見白底紅字台中市召會、下端紅底長安會所。'],
['sw-sign',-1.26,.04,[4.38,5.98,1.75],4.9,6.8,'西南來向同樣的白底紅字招牌；兩面皆有2025年10月街景佐證。'],
['upper',.10,.14,[-1.25,10.3,.60],13.2,11.6,'上方為共享樓身；橘紅陽臺、米白窗帶、最上層右側兩個紅格拱窗及鐵皮檐。'],
['verse',.02,.02,[.18,3.44,.54],9.0,2.35,'正面白底紅字：台中市召會、長安會所、英文及神愛世人。'],
['context',.21,.08,[-.4,7.45,.14],19.7,19.6,'左鄰停車通道、右側鐵皮鄰樓分開；僅繪公開外觀，不推定使用範圍。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ca-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
