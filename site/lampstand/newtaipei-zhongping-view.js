import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiZhongping} from './newtaipei-zhongping.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiZhongping(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.68,.29,[-2,10.9,2],59,40,'七樓住辦宿主、深藍框、東南角兩直牌與南面紅白橫牌，會址僅4樓。'],
['entry',.04,.04,[2.05,1.8,16.0],10.4,5.2,'共用深藍拱罩、銀門及棕色凹入門面；門牌字樣待核。'],
['sign',-.05,.03,[-15.14,12.0,16.23],5.2,6.3,'中平路白底紅字神愛世人、請上四樓；另一面遮蔽不補造。'],
['reverse',-1.59,.03,[-14.22,11.97,17.03],5.2,6.3,'幸福路轉角白底紅字耶穌是主、請上四樓。'],
['wall',-1.37,.03,[-14.09,11.45,13.12],8,5.4,'南面白底紅字神愛世人；紅底白字新北市召會、第四十四會所。'],
['south',-1.50,.12,[-13.6,10.9,0],39,29,'幸福路藍色直框、金色格框玻璃長窗、鐵籠窗、紅白牆牌與商業廣告分開。'],
['roof',-.69,.72,[-1,12,0],55,44,'淺灰屋面、退縮屋突、玻璃棚；未見可核實屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt44-neighbor-context').visible=i===0||i===1||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
