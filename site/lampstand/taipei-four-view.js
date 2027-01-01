import * as T from '../vendor/three/three.module.min.js'
import {taipeiFour} from './taipei-four.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.36,.23,[0,10.2,1.2],38,36,'南京西路18巷16號，青綠窗帶、灰石門面、前後退縮，屋頂及尺寸為外部資料推估。'],
['entry',-.11,.04,[-3.1,2.40,12.1],13.7,7.0,'16號正門：玻璃雨棚、嵌玻璃門、紅墊、石柱銀欄與植栽。金屬門用途與鄰棟歸屬待核。'],
['sign-north',1.35,.045,[4.45,5.28,13.86],3.9,5.5,'2025年5月14號側街景，白底紅字「神愛世人」，底部台北市召會／第四聚會所。'],
['sign-south',-1.27,.045,[4.45,5.28,13.86],3.9,5.5,'2025年5月16號側街景，白底紅字「耶穌是主」，窄側面「台北市召會第四聚會所」。'],
['metal',.25,.015,[3.6,1.65,11.75],8.9,5.0,'正門右側獨立金屬門及相鄰棕色石框車庫；具體用途、產權及內部動線待核。'],
['roof',.28,1.16,[0,13.3,-1],32,39,'航照可見白色L形前區、深灰後區；北側屋頂退縮，建管圖4R、5R、6R；南側7R與鄰18號邊界待核。'],
['context',.32,.43,[0,9.1,5.8],35,29,'街巷及相鄰建物輪廓僅供位置參考；無法核實的背面不添加虛構門窗或招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t4-neighbor-context').visible=[6].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
