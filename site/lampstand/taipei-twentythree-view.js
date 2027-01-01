import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentythree} from './taipei-twentythree.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentythree(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.56,.25,[0,3.9,1.0],21.4,16.6,'14號2R、上層玻璃覆棚，紅屋面，與16號鄰房分開。'],
['entry',.015,.035,[-1.23,2.05,7.22],8.4,5.9,'白底紅字台北市召會第23聚會所，銀門、14號及公佈板。'],
['love',-1.19,.05,[3.73,6.09,7.65],5.4,5.4,'東北角突出招牌南面：神愛世人；底部台北市召會、23聚會所。'],
['lord',1.27,.10,[3.70,6.09,7.65],5.9,5.4,'北面耶穌是主，與南面同一塊牌；黑色支架不是屋頂牌。'],
['courtyard',.88,.09,[2.7,1.56,7.05],8.5,5.3,'右側白牆院落、黑門、白棚、木色直欄。'],
['north',1.60,.21,[3.90,3.9,.15],16.5,11.5,'北側米白牆、兩組雙風扇空調、深紅鐵雨遮及木色直欄。'],
['roof',.60,1.03,[0,6.3,.3],18.0,17.5,'航照核對雙片深紅覆棚；正式2R，第三層可見罩棚不等同正式樓層。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t23-neighbor-context').visible=i===0||i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
