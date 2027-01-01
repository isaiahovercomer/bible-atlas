import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentyeight} from './taipei-twentyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.22,.17,[0,9.8,2],15.7,29,'5R主體及6R/7R右塔，綠雨棚、白灰細磚，雙面直牌。'],
['entry',0,.02,[-.35,3.0,8.3],9.5,6.5,'原紅牌：台北市教會／第二十八／聚會所；四臂燈與捲門。'],
['east',-1.28,.04,[2.28,11.2,8.62],5.7,7.2,'由東向西所見白底紅字直牌：耶穌是主。'],
['west',1.52,.04,[2.28,11.2,8.62],5.7,7.2,'由西向東所見白底紅字直牌：神愛世人。'],
['ac',-.10,.06,[-1.98,1.65,8.3],5.3,3.9,'兩列三台共六台外置冷氣、金屬架及波板，非車庫。'],
['ramp',.15,.04,[2.1,1.55,8.22],4.8,4.3,'右銀灰捲門、淺階、灰坡道與綠白12號門牌；共享側門在再右。'],
['tower',.12,.13,[1.05,12,6.9],8.4,18,'白灰細磚塔與深色高直窗，突出雙面牌；屋頂未見確證宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t28-neighbor-context').visible=i===0||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
