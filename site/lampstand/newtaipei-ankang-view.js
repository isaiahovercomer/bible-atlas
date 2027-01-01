import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiAnkang} from './newtaipei-ankang.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiAnkang(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.45,.23,[0,11.9,.6],32.4,32.8,'褐灰八層共享住宅、綠灰窗格、深紅牌及轉角經文；非整棟會所。'],
['entry',.035,.026,[-1.2,1.87,9.25],15.9,7.7,'深紅褐底凸白字新北市召會第29會所，寬窄捲門及玻璃門。'],
['scripture',.30,.045,[5.43,3.02,9.3],7.2,5.0,'右白灰底凸字神愛世人、耶穌是主；圓紅印標細字未辨。'],
['corner',1.30,.04,[7.85,1.87,9.10],5.7,4.8,'轉角側面米白紅字新北市召會、第廿九會所；保留原牌廿。'],
['door',.12,.03,[2.94,1.46,9.30],7.5,5.1,'右銀框玻璃門、前方小斜道與較窄捲門，未核內部。'],
['mesh',.28,.32,[0,8.0,9.75],19.5,13.5,'三樓附近向巷側延伸細網及斜撐、二樓白弧格窗。'],
['roof',.56,1.0,[0,17.9,0],29.5,25.5,'灰色及綠色屋面依航照近似；未見確證屋頂招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ak-neighbor-context').visible=i===0||i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
