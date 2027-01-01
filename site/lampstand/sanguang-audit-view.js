import * as T from '../vendor/three/three.module.min.js'
import {sanguang} from './sanguang-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=sanguang(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.53,.08,[1.4,8.0,2.4],16.0,19.5,'2025年12月實景：地面簽名門面、五層共享樓身、紅磚與米白窗帶。'],
['entry',-.10,.06,[-.1,1.95,3.58],6.65,6.30,'依2018年4月開門實照展示玻璃門、窄捲門及坡道；2025年街景寬捲門為關閉。'],
['nw-sign',-1.12,.04,[-2.30,4.90,4.34],3.10,2.77,'西北來向：橫式白底紅字台中市召會、紅底白字三光會所。'],
['se-sign',1.14,.03,[-2.30,4.90,4.34],3.10,2.77,'東南來向：同一突出橫式招牌另一面；2025年褪色。'],
['upper',.06,.15,[2.5,10.3,2.85],11.6,12.3,'二樓紅磚、黑百葉通風口、上方米白樓身與格窗，屋頂無可證實會所招牌。'],
['verse',-.06,.015,[-.10,4.12,3.55],5.25,2.55,'2025年褪色的神愛世人橫招與兩端圓形標記，2020、2018年紅字較鮮明。'],
['context',-.28,.08,[.8,7.45,2.6],18.8,18.8,'左68號門面與右側寬綠捲門獨立；不能據此推定為會所使用範圍。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('sg-neighbor-context').visible=i===6;hall.getObjectByName('sg-main-shutter').visible=i!==1;const ramp=hall.getObjectByName('sg-ramp-slope');if(!ramp.userData.separateMaterial){ramp.material=ramp.material.clone();ramp.userData.separateMaterial=true}ramp.material.color.set(i===1?'#90918b':'#638a68');const land=hall.getObjectByName('sg-ramp-landing');if(!land.userData.separateMaterial){land.material=land.material.clone();land.userData.separateMaterial=true}land.material.color.set(i===1?'#90918b':'#69926b');document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
