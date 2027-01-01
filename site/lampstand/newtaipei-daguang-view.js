import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiDaguang} from './newtaipei-daguang.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiDaguang(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.53,.25,[0,7.4,1.0],15.0,24.0,'五層共享公寓，一樓14號門面與右側外挑白底紅字直牌。'],
['entry',.00,.02,[.0,1.75,6.2],9.5,4.4,'米白細長磁磚、窄金屬捲門、右鐵窗、左雙冷氣；右鄰公用樓梯門不當作專用入口。'],
['west',-1.05,.10,[3.58,4.88,7.78],5.3,4.2,'2022年7月從西往東，「耶穌是主」白底紅字直牌。'],
['east',1.10,.10,[3.58,4.88,7.78],5.3,4.2,'2022年7月從東往西，「神愛世人」白底紅字直牌，末字部分受鐵棚遮蔽。'],
['upper',-.12,.19,[0,9.1,6.2],10.3,12.9,'五層住宅公寓鐵籠陽臺及冷氣，非會所專有樓層。'],
['lane',-.74,.15,[1.0,4.5,6.2],16.7,12.7,'大觀路二段265巷18弄，街景可核對相鄰遮棚與狹窄巷道。'],
['roof',.70,.91,[0,12,0],15.5,20,'航照近似白灰覆蓋及綠色遮雨構件；無後門與屋頂標語佐證。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt11-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
