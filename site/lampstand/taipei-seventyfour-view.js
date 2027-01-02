import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventyfour} from './taipei-seventyfour.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSeventyfour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.30,.065,[10.3,3.28,25.1],18.3,12.0,'入口與共享大樓：2025西側街景、2020業主入口照互證，僅B1為會所。'],
 ['entry',.08,.018,[12.2,1.84,25.7],10.0,5.9,'黑雨遮、直格雙門、左對講機、右粉褐石板及盆栽，中間入口留空。'],
 ['sign',.03,.018,[11.9,3.32,25.30],5.5,3.8,'2025年2月彩色LED牌，原照文字未辨，不猜造。'],
 ['historic',-.45,.055,[12.2,2.29,25.7],8.0,6.7,'2020年9月業主入口照：白光邊框及過曝白字，另列歷史外觀。'],
 ['south',1.04,.15,[16,6.1,20],23,20,'2025年1月民權東路轉角：灰白曲簷、獨立地面商家。'],
 ['upper',.37,.19,[0,22,11],48,54,'首都大樓地上14層地下2層；凸框窗和角落弧簷，會所僅B1。'],
 ['roof',.42,1.05,[0,22,0],58,58,'2025西側屋頂未見宗教牌，背面、實際平面與高度未丈量。']
];
const hist=hall.getObjectByName('t74-historical-owner-lighting'),current=hall.getObjectByName('t74-current-led');
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hist.visible=i===3;current.visible=i!==3;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
