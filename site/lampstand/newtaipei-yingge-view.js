import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiYingge} from './newtaipei-yingge.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiYingge(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.34,.24,[0,4.05,3.2],12.8,14.6,'尖山埔路291號，雙面紅字直式招牌、米灰前牆與露臺鐵皮。'],
['entry',.03,.02,[0,1.82,6.95],8.1,4.8,'銀灰大捲門、右側獨立網格行人門與橫向招牌。'],
['west',1.03,.02,[-2.68,5.07,7.35],3.9,4.2,'西面直式招牌白底紅字「神愛世人」。'],
['east',-1.06,.03,[-2.81,5.07,7.35],3.9,4.2,'東面直式招牌白底紅字「耶穌是主」，依公開夜間照片。'],
['sign',.00,.02,[0,3.55,7.0],7.0,2.6,'橫式白米底紅字新北市召會、黑字鶯歌／聚會所。'],
['context',.42,.17,[0,4.0,6.1],19.0,12.3,'連棟商住街廓，左右鄰棟不屬會所；窄人行道與道路。'],
['roof',.36,.79,[0,7.25,0],15.4,15.0,'上層開放露臺、銀灰波紋鐵皮屋頂，無佐證屋頂招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt8-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
