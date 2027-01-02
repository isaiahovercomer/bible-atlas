import * as T from '../vendor/three/three.module.min.js'
import {taoyuanOne} from './taoyuan-one.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會一會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taoyuanOne(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.36,.11,[-.07,7.75,.3],17.8,23.2,'2026年7月：粉磚圓角塔、綠玻璃棚與白紅橫牌。'],
 ['entry',.03,.035,[-4.25,1.62,5.64],4.8,4.05,'左白欄人行門、弧形橫條、白梯、球燈及花園欄。'],
 ['sign',-1.48,.04,[6.83,3.88,6.32],2.6,2.15,'北面：白底紅字桃園市召會一會所，紅底白字神愛世人。'],
 ['reverse',1.48,.04,[6.83,3.88,6.32],2.6,2.15,'南面：白底紅字桃園市召會一會所，紅底白字耶穌是主。'],
 ['doors',.02,.05,[2.58,2.06,5.48],10.7,4.7,'左透空格捲門、右實心鐵捲門、16號牌，右窄門；後方用途未知。'],
 ['tower',.66,.12,[-4.6,10.5,3.9],6.9,14.4,'左圓角塔與南側三個小窗；未證實屋頂經文牌。'],
 ['context',.69,.15,[1.2,7.2,.3],21.5,19.7,'14號綠篷鄰屋及左鄰另作周邊，不是會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty1-neighbor-14').visible=i===6;hall.getObjectByName('ty1-neighbor-left').visible=i===6;const e=hall.getObjectByName('ty1-verified-hall-envelope');for(const q of e.children)q.visible=![2,3].includes(i);hall.getObjectByName('ty1-name-and-signs').visible=true;for(const q of hall.getObjectByName('ty1-name-and-signs').children)q.visible=![2,3].includes(i)||q.name==='ty1-south-end-projecting-sign';yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
