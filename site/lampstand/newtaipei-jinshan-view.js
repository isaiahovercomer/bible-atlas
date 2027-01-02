import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiJinshan} from './newtaipei-jinshan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiJinshan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.32,.20,[0,10.0,0],21,31,'263號1樓、6層共享宿主；彩繪捲門為確認會所門面，265為鄰戶。'],
['entry',-.02,.015,[-.08,1.88,6.5],11.7,5.3,'白灰捲門紅字神愛世人、墨綠金山召會聚會所、葡萄藤與灰藍筒瓦。'],
['address',.14,.015,[4.0,1.75,6.38],3.8,4.1,'右邊263門牌與窄門；265門牌另戶，不作為會所。'],
['ramp',.44,.05,[3.15,1.05,6.93],5.5,4.6,'右窄門小斜板、白色分隔及藤蔓彩繪，內部動線未核。'],
['shared',-.27,.025,[-5.60,1.57,6.4],5.0,4.7,'左側共享金屬格門、信箱及綠色雨棚；不能視為已確認的會所通路。'],
['upper',-.20,.18,[0,10.8,2.5],15.4,19,'粉米磁磚、暗帶菱形浮雕、銀框凸窗、凹露臺和上部綠棚鐵籠。'],
['roof',-.42,.85,[0,17.5,0],17,17,'衛星屋面與階梯塔，沒有可辨宗教屋頂牌，精確後側未知。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('js-neighbor-context').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
