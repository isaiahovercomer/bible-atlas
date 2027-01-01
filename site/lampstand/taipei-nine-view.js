import * as T from '../vendor/three/three.module.min.js'
import {taipeiNine} from './taipei-nine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiNine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.24,.19,[0,13.2,1.0],32,34,'建國北路二段28號窄門面、八層共享建物，樓上戶別未核。'],
['entry',.035,.025,[0,2.0,6.7],6.5,5.8,'紅字雙行牌、白遮棚、右側28門牌、淡米三階、銀框玻璃雙門。'],
['sign',.03,.00,[0,3.55,6.8],4.65,3.7,'白底紅字台北市召會／第九聚會所；未確認屋頂會所招牌。'],
['door',.03,.02,[0,1.65,6.7],4.8,4.3,'雙扇銀框玻璃門各有深紅圓徽，右門牌及深色對講機。'],
['context',.24,.07,[0,3.4,5.8],21,10.1,'其他店面和各自招牌、相鄰門面、樹木及紅線人行道，不標為會所。'],
['upper',.16,.12,[0,13.4,5.9],23,26,'米灰小磚、中央雙組退縮陽台、兩側長玻璃窗帶、冷氣。'],
['roof',.31,1.02,[0,22.5,0],25,25,'航照灰屋頂、中間設備區與金屬廣告架（未重畫商業廣告）。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t9-neighbor-context').visible=[4].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
