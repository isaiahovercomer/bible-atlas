import * as T from '../vendor/three/three.module.min.js'
import {xingjin} from './xingjin-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=xingjin(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.40,.10,[-4.3,11.7,4.45],21.0,27.0,'2025年12月實景：七層興進龍庭共享建築，前側折角與米白粉褐磁磚。'],
['entry',-.08,.014,[-3.9,2.70,5.65],17.6,7.1,'地面茶舖、台中地區農會各自獨立；公共通道及72號門牌，確切會所入門未核實。'],
['west-sign',-1.19,.03,[4.32,15.3,7.64],4.75,5.65,'西來向：白底紅字台中市召會、紅底白字興進會所、5F，2025年12月可辨。'],
['east-sign',1.24,.03,[4.32,15.3,7.64],5.05,5.9,'東來向：2025年褪色，2019年9月及2022年6月可核對紅白配置。'],
['upper',-.18,.17,[-3.0,19.3,5.75],18.5,10.9,'頂部深色大樓字樣興進龍庭、粉褐與米白磁磚；不加未證實屋頂會所招牌。'],
['side',-1.18,.06,[-11.0,8.6,-1.95],17.8,20.6,'76巷一側折角、窗格、獨立捲門和綠弧遮棚；不推定為會所專用。'],
['context',-.34,.12,[-3.8,11.0,4.6],31.4,27.5,'左巷、右側較低鄰樓及興進路；五樓門牌已核，單元與實際入門待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('xg-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
