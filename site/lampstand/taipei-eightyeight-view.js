import * as T from '../vendor/three/three.module.min.js'
import {taipeiEightyeight} from './taipei-eightyeight.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會耶穌是主神愛世人第八十八聚會所').catch(()=>{});
const {s:hall}=taipeiEightyeight(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.21,.09,[.0,2.55,1.95],8.7,6.05,'2025年8月正面：銀色雙語橫牌、左人行門與右鐵捲門。'],
 ['entry',.04,.015,[-1.52,1.36,2.2],3.0,3.3,'15號綠白門牌、幾何紋銀門及門燈；右側鐵捲門用途未核。'],
 ['sign',1.50,.035,[-3.06,2.60,2.28],1.22,1.42,'白底紅字圓角方燈箱：耶穌／是主。'],
 ['reverse',-1.50,.035,[-3.06,2.60,2.28],1.22,1.42,'另一面白底紅字：神愛／世人。'],
 ['name',.02,.025,[.05,3.22,2.70],7.9,2.7,'銀色雙語橫牌：台北市召會第八十八聚會所／THE CHURCH IN TAIPEI／HALL 88。'],
 ['context',.18,.13,[-.35,8.6,.5],12.8,19.8,'上方住宅5排可見窗、左白塔與右鄰房均為周邊；非會所全部。'],
 ['history',.17,.10,[.0,2.55,1.95],8.7,6.05,'2025年2月街景：相同門牌、門與捲門，尚無8月照片的新招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('t88-residential-host').visible=[0,5,6].includes(i);hall.getObjectByName('t88-left-brick-boundary').visible=![2,3,4].includes(i);const e=hall.getObjectByName('t88-entry-facade');for(const q of e.children)q.visible=![2,3].includes(i);hall.getObjectByName('t88-bilingual-canopy').visible=![2,3,6].includes(i);hall.getObjectByName('t88-projecting-scripture').visible=i!==6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
