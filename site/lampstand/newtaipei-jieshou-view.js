import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiJieshou} from './newtaipei-jieshou.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiJieshou(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.18,[0,11.2,0],33.0,33.0,'介壽路197號七層共用華廈，十三會所位於4樓。'],
['entry',-.02,.01,[1.02,1.72,7.1],8.2,5.2,'地面共用金屬門與小型新北市召會白紅藍招牌，非旁邊汽車美容店。'],
['sign',-.85,.025,[-3.1,9.9,7.4],8.1,6.0,'左中轉角白底紅字耶穌是主、藍框，另一面文字未核。'],
['floor',-.04,.025,[-.44,10.2,6.95],9.6,5.0,'官方4樓地址；中央長窗淺簾，不推定其他單元用途。'],
['west',-1.12,.14,[-9.75,11.0,0],22.0,28.0,'西側白灰磁磚、金屬窗籠、綠雨棚及冷氣。'],
['shops',-.15,.04,[0,2.2,6.9],24.0,8.1,'不動產及汽車美容、醫院招牌皆是獨立商家／單位。'],
['roof',.31,1.07,[0,21.9,0],29.8,24.0,'航照灰屋面與紅褐屋片、框架，沒有會所屋頂大招牌證據。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nj13-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
