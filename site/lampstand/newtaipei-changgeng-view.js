import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiChanggeng} from './newtaipei-changgeng.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiChanggeng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.25,.14,[-4.8,38,4],49,108,'名軒快樂家23至24層共用宿主，249號一樓在圓頂社區門右側。'],
['entry',.02,.04,[-5.90,2.53,12.0],7.3,7.2,'2025年12月街景與2022照片確認黑框玻璃門、白底紅字雙句牌、石材方柱。'],
['sign',0,.02,[-5.9,3.66,12.30],5.8,1.8,'神愛世人 耶穌是主，右下召會聚會所，黑框兩端黑百葉。'],
['glass',-.06,.025,[-5.9,1.72,12.0],5.5,4.3,'249號玻璃門由黑色橫豎框構成，上部深色窗，室內不臆造。'],
['dome',-.35,.12,[-17,5.5,12.9],16,13.8,'古典銅色圓頂、階梯檐、圓形飾紋及柱頭為社區共用門，不是會所。'],
['boundary',.17,.08,[-.5,4.6,11.8],22,12,'249號在圓頂右側第一店面，旁邊其他店面及高層屬共同宿主。'],
['roof',.38,.73,[0,45,0],47,96,'淺褐白色塔樓的層疊頂冠與屋突；兩側未見可辨宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt53-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
