import * as T from '../vendor/three/three.module.min.js'
import {taoyuanSeven} from './taoyuan-seven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','大溪鎮召會聚會所').catch(()=>{});
const {s:hall}=taoyuanSeven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.38,.12,[0,8.1,1.2],25,23.8,'2022米灰底紅磚上部、金字、灰石窗框及開放屋頂；4、5樓為住家。'],
 ['entry',.01,.025,[-.04,1.65,7.12],8.55,4.15,'100號雙扇格玻璃門、門牌、平雨棚及兩側植槽。'],
 ['sign',.02,.02,[.65,7.15,7.87],9.6,3.05,'大溪鎮召會及右下小金字聚會所；保留現場原稱謂。'],
 ['side',-1.26,.11,[-8.55,6.55,.25],19.6,17.8,'2022埔仁路側四大窗、上方紅磚小窗、凹入側門與部分捲門。'],
 ['parking',-1.58,.09,[-10.20,1.50,.15],16.8,5.25,'埔仁路側露天磁磚停車區，未證實封閉車庫或側入口用途。'],
 ['upper',-.36,.15,[0,12.8,0],24.4,11.2,'灰米屋頂開放矩形梁框、兩端出窗；4、5樓僅公共外觀。'],
 ['context',.43,.11,[2.65,7.9,1.0],31.5,22.0,'右方兒童照顧中心圓塔作街景脈絡，不屬100號會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty7-childcare-neighbor').visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
