import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBaliLongxing} from './newtaipei-bali.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBaliLongxing(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.53,.16,[-.6,5,2],17,20,'2024街景三個可見層紅磚及兩塊白紅牌；現用待核，不作新的打卡。'],
['entry',0,.02,[0,1.9,6.5],8.7,4.7,'銀色捲門與左側窄銀門，2樓歷史聚會記錄，現用未核。'],
['sign',-.90,.04,[-4.10,6.53,7.28],4.5,5.2,'2024白底紅字神愛世人，突出左側。'],
['name',-.96,.03,[-4.10,4.11,7.28],2.6,2.0,'2024下方白紅新北市召會／五十四會所及公開電話。'],
['side',-.15,.06,[-3.16,1.71,6.55],3.0,4.0,'左窄銀門上鐵格，樓梯內部未核。'],
['boundary',-.16,.12,[0,6.3,5],21,18,'灰樓與右側華山基金會為鄰棟，非會所。'],
['roof',.32,.75,[0,5.5,0],15,18,'紅磚白格框、平頂；未見可辨宗教屋頂牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt54l-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
