import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentytwo} from './taipei-twentytwo.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentytwo(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.43,.19,[-.10,12.3,2.1],36.5,34.7,'8R/7R/5R紅磚住宅及圍牆，1樓會所資料；不將整棟列為會所。'],
['entry',.01,.015,[2.0,1.85,9.05],12.4,5.8,'紅磚拱門、左藍1門牌、左上階梯與右步道、牆黑字原名及神愛世人四獨立牌。'],
['lovesyou',.68,.07,[10.1,5.6,5.9],10.5,7.8,'東南側翼兩片白底褪紅字耶穌愛你。'],
['garage',.67,.02,[10.3,1.45,7.50],10.8,7.1,'東南側翼下方銀灰捲門車庫與斜車道；未核實專用。'],
['courtyard',-.26,.11,[-4.75,3.5,7.9],20.5,12.0,'圍牆尖飾鐵欄、左側綠玻璃棚與凸窗、拱門綠弧棚及後院。'],
['balconies',.15,.18,[-2.5,13.5,5.9],24.2,24.8,'中央8R及側翼7R、前緣5R，紅磚階梯量體與玻璃陽臺。'],
['roof',.59,.97,[0,18.7,.7],35.0,30.1,'航照所示灰色屋面、綠棚與退縮樓層概略，後側受鄰房遮擋。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t22-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
