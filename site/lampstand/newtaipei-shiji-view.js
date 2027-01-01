import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiShiji} from './newtaipei-shiji.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiShiji(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.30,.23,[0,31.1,0],65,86,'A棟共享18樓商辦，黃綠玻璃、銀灰板、深褐柱腳；非整棟會所。'],
['entry',.0,.01,[-.05,1.70,.12],6.7,4.3,'2025年9月五樓入口照片：透明藍字原牌、左木牌、右霧玻璃門；獨立局部模型。'],
['plaque',.04,.0,[-.77,1.79,.00],1.65,1.20,'原牌：新北市召會／第三十二會所／世紀會所；壓克力與四角金屬固定座。'],
['door',.14,.025,[1.72,1.38,.14],2.45,3.2,'銀框微開霧玻璃門、圓形裝飾、深色直把和黑地墊；室內不推測。'],
['plaza',.80,.17,[17,18,8],56,49,'南側黃綠玻璃、共享廣場及中國信託銀行，銀行非會所。'],
['lobby',.16,.05,[-.5,4.9,20.4],47,15,'中正路共享A棟入口，米褐方柱和深褐柱腳；沒有會所地面招牌。'],
['wood',.0,.0,[-2.10,1.81,.00],.70,1.22,'左側木牌：極大的奧祕／基督與召會；由右至左。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();const vignette=[1,2,3,6].includes(i);hall.getObjectByName('sj-five-floor-photo-entrance').visible=vignette;hall.getObjectByName('sj-shared-a-host').visible=!vignette;hall.getObjectByName('sj-neighbor-context').visible=!vignette&&(i===0||i===4||i===5);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
