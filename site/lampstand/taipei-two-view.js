import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwo} from './taipei-two.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.25,.18,[-3.4,36.3,2.3],57.0,85.0,'22層ONE@台北共享住商樓。官方二會所3樓、六十四會所4樓，非整棟會所。'],
['entry',-.28,.015,[13.5,2.3,16.5],20.0,6.7,'成都路側公共入口紅字招牌、石座、白牆開口與共享側向車道；上樓動線待核。'],
['sign',.24,.02,[16.35,2.15,16.2],2.8,4.5,'2025年2月街景可見白底紅字台北市召會、底部紅底白字第二聚會所；未見獨立六十四會所招牌。'],
['upper',.16,.05,[0,50.3,7.6],49,54.0,'深灰窗格、白色折線陽臺環帶、右側相對較低北翼；樓層精確分隔待核。'],
['rear',3.03,.12,[0,34.5,-9.3],53,80.0,'康定路46巷南側白色折線帶、深灰石材基座、玻璃門階梯及鐵捲門。'],
['roof',.41,.88,[0,68.6,0],52,43,'航照可見白色屋緣、橘色屋面、中央灰色機房與圓形構件，未見可核會所屋頂文字。'],
['context',.22,.14,[0,29.0,7.3],66.5,79.0,'成都路側前方相鄰舊建物及通道僅供定位；與共址22層樓區分。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('tp2-adjacent-context').visible=[1,2,6].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
