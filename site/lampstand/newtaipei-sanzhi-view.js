import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiSanzhi} from './newtaipei-sanzhi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiSanzhi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.25,.14,[0,11.0,3.5],25,32,'美家園7層宿主白方磚，二樓會所經文牌及右側57會所立牌。'],
['entry',.05,.02,[4.58,1.42,8.35],5.5,3.8,'右側公共銀雙門、左側坡道和階梯；非已確認專屬會所入口。'],
['scripture',.01,.02,[-1.76,3.45,8.25],12.4,4.3,'左神愛世人、右耶穌是主，米白底鮮紅書法；下商店非會所。'],
['sign',-1.29,.05,[3.60,4.77,9.01],4.1,4.7,'北向白底紅字新北市召會、紅帶57會所、請上2F；2024年1月街景。'],
['south',1.16,.05,[3.60,4.77,9.01],4.1,4.7,'南向同樣白紅文字，2024三民街5號遠角確認，不用臆測反面。'],
['upper',.20,.14,[0,12.8,7.5],16.4,19.2,'七層美家園宿主、白拱格、黑籠窗、綠棚及突出銀窗，會所僅二樓。'],
['roof',.39,.76,[0,11.0,0],30,32,'灰屋面與可見深色金屬棚；未見宗教屋頂牌，其他屋面細節未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt57-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
