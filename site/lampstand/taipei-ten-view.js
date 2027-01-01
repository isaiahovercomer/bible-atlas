import * as T from '../vendor/three/three.module.min.js'
import {taipeiTen} from './taipei-ten.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.39,.25,[0,4.9,.0],19,17,'木柵路三段85巷6號，建管原2R與後闢三層現貌相符。'],
['entry',-1.45,.055,[-6.85,1.65,1.4],8.1,5.2,'85巷側真實入口：白色黑線門、黑框玻璃門、孔板雨棚、步道扶手。'],
['sign',.05,.01,[5.62,6.62,5.42],3.15,6.9,'白牆右端兩列灰金屬立字：台北市召會／第十聚會所。'],
['screen',-1.10,.10,[-7.1,1.53,-.5],4.8,4.5,'深灰金屬圓孔屏風、套疊線條白門及側面窄窗。'],
['plants',-.08,.04,[0,1.50,5.5],15.3,6.3,'北面細長黑窗和成列白方盆植栽，非正門。'],
['upper',-.17,.08,[0,6.8,5.1],15.5,9.7,'白色矩形開口與玻璃欄，最上一層有灰色屋頂雨棚。'],
['roof',.32,1.05,[0,8.2,0],18.7,19,'航照灰色浪板屋頂及西緣窄綠屋片，屋頂無文字招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t10-neighbor-context').visible=[4].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
