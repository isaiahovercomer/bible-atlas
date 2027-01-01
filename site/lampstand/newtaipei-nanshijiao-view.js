import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiNanshijiao} from './newtaipei-nanshijiao.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiNanshijiao(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.31,.18,[0,7.25,.55],28,25.8,'約五層共享建物，淡橘磁磚、青灰上層、金直牌及紅色雙面經文。'],
['entry',.025,.028,[.70,1.97,7.70],7.7,5.5,'金色凸字直排新北市召會／第三十一聚會所，原牌逐字核對。'],
['north',-1.18,.10,[3.30,4.66,8.12],5.4,4.9,'朝北白底凸紅字神愛世人，紅色側框。'],
['south',1.23,.09,[3.30,4.66,8.12],5.4,4.9,'朝南白底凸紅字耶穌是主，兩面均已核實。'],
['door',.12,.035,[-1.0,1.76,7.80],5.4,4.8,'銀框深色玻璃門、霧面橫帶、黑石階、窄棚及投射燈。'],
['ramp',-.25,.06,[-6.84,1.53,7.87],5.0,4.5,'左側窄共用門、郵箱與坡道扶手，未證專屬權。'],
['upper',.47,.42,[0,9.9,4.1],22.5,18.7,'上層白鐵窗籠、伸出藍玻璃陽臺、冷氣及屋緣棚；法定樓層待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ns-neighbor-context').visible=i===0||i===4||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
