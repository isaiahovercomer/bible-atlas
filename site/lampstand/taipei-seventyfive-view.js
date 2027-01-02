import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventyfive} from './taipei-seventyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會七十五會所神愛世人耶穌是主佈告欄').catch(()=>{});
const {s:hall}=taipeiSeventyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.20,.045,[0,7.25,9.8],21.8,17.5,'2025年4月：三座淺石拱、棕磚、二樓左右牌面；左共用入口。'],
 ['entry',-.11,.015,[-2.8,1.72,10.4],15,5.8,'左側共用凹入入口81號、佈告欄；中捲門與右暗色凹入處用途分開。'],
 ['sign',0,.018,[-6.2,6.22,10.8],6.9,4.5,'業主照與2025街景均確認台北市召會／七十五會所，無第字、白邊紅字與紅白圓徽。'],
 ['scripture',0,.016,[0,6.03,10.8],6.9,4.5,'中間二窗紅白字由左至右為神愛世人、耶穌是主。'],
 ['arches',-.23,.08,[0,8.23,10.8],20.6,11.6,'三道淺灰拱、上窗深框、棕磚、淺色柱與二樓白窗。'],
 ['upper',-.25,.16,[0,20,0],26,45,'柏克萊大廈共享12F/B1；棕磚、深框窗、格欄與局部褐色雨遮。'],
 ['roof',-.24,1.02,[0,23,0],29,43,'可見屋頂未見宗教招牌；背側、尺寸及二樓戶界未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
