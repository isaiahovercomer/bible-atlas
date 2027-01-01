import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiMingyang} from './newtaipei-mingyang.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiMingyang(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.30,.12,[0,19.9,2.4],37.5,49.0,'十二樓捷運天廈共享塔樓；會所4樓三片紅字白牌，其他樓層非會所。'],
['entry',.01,.02,[0,11.4,10.0],33.5,10.0,'四樓左神愛世人、中新北市召會永和區名揚會所、右耶穌是主；下方藍天幼兒園。'],
['garage',-.06,.02,[.45,2.0,9.1],11.6,6.8,'騎樓中央退縮共用車庫門，車庫前請勿停車；旁有玻璃入口，未證會所專屬。'],
['south',-1.04,.28,[-5.7,19.5,2.3],38.0,48.0,'西南側可見窗格、冷氣、鐵籠及屋頂裝飾；與相鄰樓棟分開。'],
['north',1.04,.28,[5.7,19.5,2.3],38.0,48.0,'東北側可見部分窗格，鄰房遮擋背側不臆造。'],
['stores',.02,.05,[0,5.82,10.0],34.0,13.8,'藍天幼兒園、Curves、診所及店家皆為非會所商業樓層。'],
['roof',.68,.94,[0,34.1,0],39.0,35.8,'灰平屋面及中央拱形裝飾、屋突概略；未見屋頂會所牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt24-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
