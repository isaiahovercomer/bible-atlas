import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiZhuwei} from './newtaipei-zhuwei.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiZhuwei(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.48,.15,[0,18.6,0],56,60,'理想家A棟共用宿主，會址僅4樓；米灰石板及綠玻璃、角牌和前庭。'],
['entry',1.54,.03,[9.25,1.70,.9],11.8,6.1,'騎樓內綠色玻璃共用門、右紅色商業店面；2017年交通附件確認入口左側上四樓。'],
['sign',.25,.04,[12.18,12.4,12.41],4.5,5.8,'2024年西面白底褪紅神愛世人與電話8809-3041，底端小字不臆造。'],
['reverse',2.55,.03,[12.18,12.4,12.41],4.5,5.8,'2022年東面白底紅字耶穌是主與電話8809-3041；同一轉角牌反面。'],
['wall',.04,.04,[.7,11.24,13.12],17.4,4.6,'2024年4樓綠玻璃上分兩段紅字白邊「新北市」「召會」。'],
['east',1.56,.03,[11.16,11.24,8.9],10.0,5.2,'2017年官方附件東側玻璃紅字白邊「竹圍會所」；近況字樣未逐字重核。'],
['roof',.55,.80,[0,22,0],56,58,'淺色屋面與退縮屋突，未見宗教屋頂牌；精確屋界待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt45-neighbor').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
