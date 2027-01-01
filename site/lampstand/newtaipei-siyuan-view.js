import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiSiyuan} from './newtaipei-siyuan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiSiyuan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.64,.34,[2,4.8,2],47,27,'米黃粉紅獨棟、民樂街騎樓、長青街綠柵及轉角四面獨立招牌。'],
['entry',-.17,.05,[1.0,2.0,15.9],17.8,6.6,'75號門牌、米黃騎樓柱、內縮階梯和鐵格門、旁小招牌。'],
['sign',-.58,.04,[10.5,6.60,17.29],5.8,6.3,'東面神愛世人、南面新北市召會；淡藍灰白底紅字。'],
['reverse',2.24,.04,[10.5,6.6,17.29],5.8,6.3,'西面耶穌是主、北面新北市召會；兩面經文下方署第四十三會所。'],
['side',.95,.14,[9.1,1.34,14.3],6.9,4.5,'轉角側銀門與綠色直柵、混凝土圍牆；銀門用途未核，不稱車庫。'],
['north',1.40,.10,[7.9,5.0,0],37,14.0,'長青街側窗、粉紅橫帶、室外機及整排綠雨罩。'],
['roof',.87,.76,[1,6.2,0],43,32,'衛星見淺綠屋面、修補板、通風帽與灰色前端水箱；未見屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt43-separate-context').visible=i===0||i===1||i===4||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
