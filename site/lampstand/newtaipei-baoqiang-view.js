import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBaoqiang} from './newtaipei-baoqiang.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBaoqiang(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.43,.25,[0,16.4,0],73,49,'共享辦公大樓灰石、藍玻璃窗帶與南深窗格；一樓左側會所，總樓層近似。'],
['entry',.03,.006,[-12.8,2.40,11.0],7.6,6.0,'2024年現用淺底黑字：新北市召會第30聚會所／The Church In New Taipei City／Hall 30。'],
['canopy',-.42,.14,[-12.8,3.6,12.2],8.4,7.6,'銀色挑棚前圓管、底部梁與圓燈，與辦公樓共用外觀協調。'],
['ramp',.37,.08,[-11.05,1.1,11.55],7.6,4.8,'四銀框玻璃門、右斜坡雙扶手及左石階、綠色花槽。'],
['neighbor',.13,.10,[-7.30,2.24,11.5],15.5,7.4,'相鄰獨立門與斜石柱金字寶強路6-2號，不誤認為會所入口。'],
['historical',.03,.006,[-12.8,2.42,11.0],7.5,6.0,'2013年10月業主舊牌新店市召會聚會所、THE CHURCH IN HSIN DIAN MEETING HALL；非現用。'],
['roof',.62,1.05,[0,28.7,0],72,60,'灰屋面及機電設備依航照近似，未證屋頂經文牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('bq-neighbor-context').visible=i===0||i===3||i===4;hall.getObjectByName('bq-current-plaque').visible=i!==5;hall.getObjectByName('bq-old-plaque').visible=i===5;hall.getObjectByName('bq-door-current-name').visible=i!==5;hall.getObjectByName('bq-door-old-name').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
