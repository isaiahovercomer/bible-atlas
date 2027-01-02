import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventysix} from './taipei-seventysix.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第七十六會所號一樓').catch(()=>{});
const {s:hall}=taipeiSeventysix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.36,.055,[1.15,3.20,7.20],13.4,10.8,'2024年9月1號與6號街景：灰共用入口、右白紅牌、左藍格窗。'],
 ['entry',-.09,.02,[3.28,1.54,7.70],6.8,4.8,'灰金屬雙門、混凝土頂梁、右柱對講機和白紅會所牌。'],
 ['sign',-.21,.018,[4.84,1.98,7.86],2.05,2.35,'2020完整照片核對直牌；特寫暫隱鄰棚以看清文字，2024原況部分遮擋。'],
 ['historic',.10,.02,[.10,2.20,.83],4.6,4.1,'2020年9月歷史照片重建：銀框白底紅字燈箱、綠米條紋雨遮；2024現況未確認。'],
 ['side',-.47,.06,[-2.4,2.05,7.2],9.0,5.5,'6號反向核對長藍鋼格窗、灰色高牆與西巷。'],
 ['upper',-.24,.17,[0,6.38,0],15.6,15.8,'共享四層灰色公寓，褐色鐵籠、白鐵窗及雨遮；會所只在一樓。'],
 ['roof',-.23,1.02,[0,6.5,0],16.5,17.5,'上部未見會所屋頂招牌；背面、實際尺寸、屋頂全貌待核。']
];
const historic=hall.getObjectByName('t76-historical-detail'),current=hall.getObjectByName('t76-current-exterior'),neighbor=hall.getObjectByName('t76-adjacent-low-shed');
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;historic.visible=i===3;current.visible=i!==3;neighbor.visible=i!==2;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
