import * as T from '../vendor/three/three.module.min.js'
import {taipeiFortyseven} from './taipei-fortyseven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFortyseven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.48,.18,[0,18.6,0],42,58,'吉慶大廈12層共享宿主；四十七會所官方登錄1號3樓，並非整棟。'],
['entry',-.03,.02,[0,3.0,11.1],31,8.5,'重慶南路面騎樓、白柱、黃色轉角店面、紅色及桃紅店牌；專屬會所入口未核。'],
['floor',-.25,.03,[-3,6.6,10.1],26,8.7,'二樓銀框窗及三樓長窗；三樓實際聚會戶界未核，非整層會所。'],
['side',-1.43,.06,[-14,5.4,0],26,13.5,'寧波西街側；二樓銀窗、三樓青綠玻璃、綠色商業牌與機車行。'],
['sign',-.78,.05,[-11.8,2.6,9.1],12.2,6.2,'黃色萬香轉角商牌及北側綠色商業牌，皆非召會。未見可辨會所外牆招牌。'],
['upper',-.57,.18,[0,22.2,0],38,31,'上部灰白梁柱、不同窗格、外置冷氣和鐵籠，依雙街可見外觀。'],
['roof',-.55,.89,[0,27,0],38,30,'衛星見灰屋面、植栽、紅褐多角構造；兩側沒有辨識出宗教屋頂牌，未核處只作示意。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t47-neighbor-context').visible=i===0;hall.getObjectByName('t47-street-trees').visible=i===0;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
