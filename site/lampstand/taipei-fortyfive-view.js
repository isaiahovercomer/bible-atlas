import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyfive} from './taipei-fortyfive.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyfive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.18,.17,[0,7.8,2.7],21,25,'灰白小磁磚五個可見層、銀框窗及長紅字牌，會所僅一樓。'],
['entry',.05,.02,[0,1.64,7.6],14.8,5.7,'左雙層鐵格窗與兩冷氣、中窄灰門、綠白4號，右內縮玻璃開口；用途未核。'],
['door',.02,.02,[-.78,1.45,7.7],4.8,3.5,'中央窄灰門與4號門牌，右側銀灰捲門盒和玻璃門。'],
['sign',.02,.06,[-6.68,5.55,7.25],3.4,4.9,'左角四個分開的米白底紅字神、愛、世、人牌盒；背面未核。'],
['upper',.12,.17,[0,10.38,7.0],15.5,14.2,'上方住宅：冷灰銀框窗、黑格窗、米色棚與綠邊棚。'],
['name',.01,.025,[0,3.28,7.7],14.5,3.9,'2025街景原文：台北市教會第四十五聚會所，紅色書法及銀灰下緣。'],
['roof',-.26,.75,[0,9.2,0],25,26,'灰屋面、小綠屏與可見頂層；未見可辨屋頂宗教招牌，後側未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t45-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
