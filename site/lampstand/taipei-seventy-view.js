import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventy} from './taipei-seventy.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSeventy(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.42,.045,[1.0,6.7,6.4],19.2,15.3,'2025年12月三位置：二樓雙色橫牌、右側經文牌、白灰共享樓體。'],
 ['entry',.02,.03,[.5,1.55,7.8],15.8,4.9,'左共用入口及信箱；右一樓音樂藝坊及捲門均非二樓會所。'],
 ['sign',.04,.04,[2.6,5.32,9.1],8.2,5.0,'左白紅台北市召會、右紅白第七十會所、綠鐵格、三台冷氣。'],
 ['west',-1.02,.02,[6.84,6.04,9.73],5.3,5.7,'239號街景：西側白底紅字神愛世人。'],
 ['east',1.02,.02,[6.84,6.04,9.73],5.3,5.7,'241號街景：東側白底紅字神愛世人。'],
 ['upper',-.20,.14,[.4,10.8,0],19.0,23.0,'共享樓體中央樓梯窗、棕框外凸窗、弧形陽臺及籠窗，只有二樓會所。'],
 ['roof',-.26,1.08,[0,15,0],21.0,25.0,'屋頂未見宗教牌，樓體尺寸、背面及法定樓層待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
