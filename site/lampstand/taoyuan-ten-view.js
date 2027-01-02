import * as T from '../vendor/three/three.module.min.js'
import {taoyuanTen} from './taoyuan-ten.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','中央會所').catch(()=>{});
const {s:hall}=taoyuanTen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.25,.12,[0,6.6,2.3],15.5,19.2,'2016官方照片復原：紅磚正面和深灰綠平窗眉；現況與外部尺寸未核。'],
 ['entry',.01,.03,[-1.0,1.65,7.1],5.25,4.45,'銀格玻璃門與淺色平雨棚，依2016照片；不代表現況。'],
 ['sign',.02,.015,[.78,1.94,7.15],2.6,2.25,'右側小黃牌原照片文字不可辨，未補造經文或會所名。'],
 ['passage',-.79,.08,[-4.5,1.73,7.0],5.8,4.6,'照片左側綠框棚廊，深度僅推估。'],
 ['windows',.02,.08,[-.6,8.6,7.1],6.2,10.1,'照片可辨窄窗和平窗眉；最高一排依四層比例推估。'],
 ['side',-1.37,.13,[-1,6.6,0],17.2,16.0,'側後立面是中性估計量體；無168巷近距街景可核。'],
 ['upper',.45,.32,[0,11.6,0],15.2,10.5,'屋頂僅量體示意，不推定經文字、屋面或設施。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
