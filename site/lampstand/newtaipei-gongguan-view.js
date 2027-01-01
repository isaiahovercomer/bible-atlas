import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiGongguan} from './newtaipei-gongguan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiGongguan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.24,.23,[0,11,-3.3],48,38,'公館街258號地下一層，8層金華龍邸共享前後翼，不代表整幢均是會所。'],
['entry',.02,.025,[0,2.7,5.9],10.0,7.2,'白底暗紅新北市召會／第四聚會所，左玻璃門、中央銀格門、右捲門。'],
['sign-east',-1.55,.02,[3.10,4.10,6.57],2.5,4.6,'254號方向東側白底暗紅神愛世人。'],
['sign-west',1.55,.02,[3.10,4.10,6.57],2.5,4.6,'266號方向西側白底暗紅耶穌是主。'],
['lobby',.12,.015,[5.9,2.8,5.9],12.5,8.2,'右側金華龍邸獨立住宅入口，會所B1室內動線未確認。'],
['upper',.24,.16,[0,13,4.5],44,29,'粉灰外牆及大量不鏽鋼外推窗籠、綠遮棚，樓上不標為會所。'],
['roof',.23,1.13,[0,21,-5.8],48,37,'航照前翼白色屋頂、灰設備區、後方另一共享翼與空間。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ng-neighbor-context').visible=[4].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
