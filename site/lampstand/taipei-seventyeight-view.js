import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventyeight} from './taipei-seventyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','神愛世人').catch(()=>{});
const {s:hall}=taipeiSeventyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.20,.09,[1.0,6.7,5.8],22,18,'2025年6月：紅棕磚樓、雙塔、綠雨遮、分開的橋道。'],
 ['entry',.10,.04,[5.3,1.65,9.0],6.9,5.4,'2025右橋對棕門，小紅牌不可辨；B1專屬下行未拍到。'],
 ['historical',.03,.025,[5.55,1.52,6.4],3.5,3.0,'2022年11月歷史白底紅字「神愛世人」，不代表2025現況。'],
 ['bridges',-.48,.35,[0,1.2,9.6],17.5,8.3,'跨排水溝的兩座人行橋、黑欄杆及灰白人行道；沒有確認會所車庫。'],
 ['canopy',.25,.08,[0,8.8,6.6],15,9,'上層綠雨遮及白色欄杆、綠窗和右凸白窗。'],
 ['upper',-.30,.18,[0,6.5,1.0],22,18,'共享樓體，不是整棟會所；僅按街景可見立面建模。'],
 ['roof',-.31,1.02,[0,7.5,0],22,18,'屋頂雙塔及無可確認宗教牌；後面與實際尺寸未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("t78-historic").visible=i===2;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
