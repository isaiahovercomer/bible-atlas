import * as T from '../vendor/three/three.module.min.js'
import {lingdong} from './lingdong-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=lingdong(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.06,-.21,[0,7.0,3.3],7.7,16.0,'2024年10月：四層共享排屋，紅磚柱、白磁磚格線與紅瓦簷。'],
['entry',-.08,-.035,[0,1.8,2.8],6.8,4.9,'28號店面：銀框玻璃入口、側窗、窄捲門，紅磚騎樓柱。'],
['sign',.01,-.25,[0,3.15,1.0],4.8,2.2,'騎樓鐵框白底紅字：台中市召會 嶺東會所。'],
['vents',.07,.03,[0,4.74,3.8],5.4,3.3,'二層磚牆下欄有兩組綠色四花形通風磚。'],
['upper',.12,.08,[0,10.0,3.9],6.4,8.8,'白磁磚直橫框架、紅磚陽臺、陶瓦簷及弧形女兒牆。'],
['roof',.03,.12,[0,13.7,3.9],5.8,2.6,'屋頂簷及弧形帶孔女兒牆，並無可核實屋頂招牌。'],
['context',.04,-.15,[2.3,6.6,4.0],22.7,18.9,'共享排屋、相鄰店面及對面同安厝幹線排水；並非整排會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ld-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
