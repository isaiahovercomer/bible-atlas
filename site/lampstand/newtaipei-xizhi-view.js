import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiXizhi} from './newtaipei-xizhi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiXizhi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.16,.035,[0,6.4,1.2],22,23,'可見四層白灰細磚與三排陽臺、前紅磚牆及長曲雨棚；鄰大樓不等於會所。'],
['entry',.04,.04,[.0,2.22,7.75],14.8,5.5,'紅字米白底雙紅框原牌：新北市召會／汐止區會所／電話。'],
['scripture',.07,.01,[3.86,2.99,7.58],5.2,2.55,'右白底紅字神愛世人，位於捲門正上方。'],
['door',.06,.02,[3.04,1.58,7.55],7,4.5,'左灰金屬霧窗人行門和右米白捲門、門牌、滅火器箱及斜門檻。'],
['wall',-.13,.05,[-3.1,1.86,7.62],7.0,5.1,'左紅磚矮牆、深色斜柵與蔓生植物，長苔灰雨棚覆蓋。'],
['balcony',.24,.13,[.2,7.8,4.8],12.8,13.6,'上方白框封窗／開放白磚陽臺／白框封窗，綠雨遮。'],
['boundary',.50,.13,[5.0,2.7,7.6],16,8.5,'右空地及圍門屬相鄰環境，未確認為會所車庫。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('xz-neighbor-context').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
