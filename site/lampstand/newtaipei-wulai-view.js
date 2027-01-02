import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiWulai} from './newtaipei-wulai.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiWulai(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.37,.21,[0,6.45,0],23,23,'82號4樓共享宿主；金橘四字、青藍商業帶，80號便利商店為相鄰背景。'],
['entry',-.03,.035,[0,2.0,6.6],14.3,5.6,'82號青綠門牌、雙捲門、兩種青藍商牌；商業門面非會所入口。'],
['stairs',-.52,.03,[-6.1,2.0,5.0],5.0,5.7,'左側石擋土壁、上行階梯及金屬門；門後至四樓路徑未核。'],
['sign',-.09,.12,[.9,10.8,7.1],10.4,4.7,'2025年4月：左至右來、烏、空隔、穌、耶，金橘色立體字；不補中央未核字。'],
['historic',.04,.10,[0,10.0,7.0],13.0,4.8,'2019年10月白底褪紅烏來教會聚會所、褪灰神愛世人・耶穌是主；歷史視角。'],
['upper',.40,.15,[0,8.6,2.8],14.5,10.0,'銀橫欄及直柵、褪綠雨遮、深棕挑棚與鏽橘屋底。'],
['roof',-.47,.89,[0,10.4,0],17,17,'衛星屋面與後坡，法定樓層、精確後側與其他宗教牌未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('wl-neighbor-context').visible=i===0;hall.getObjectByName('wl-historical-signs').visible=i===4;hall.getObjectByName('wl-current-roof-glyphs').visible=i!==4;hall.getObjectByName('wl-historical-shop').visible=i===4;hall.getObjectByName('wl-commercial-current').visible=i!==4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
