import * as T from '../vendor/three/three.module.min.js'
import {shengang} from './shengang-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003;
const {s:hall}=shengang(true);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.26,.04,[.0,5.48,-.3],10.8,16.1,'2025年10月：218號中間街屋、白磚紅褐帶、雙面直招褪色、神愛世人橫牌；216、220為鄰戶。'],
['entry',-.08,.015,[.0,2.20,2.3],8.5,7.4,'218號騎樓白磚柱與多片藍色門牌、左深色玻璃門及藍鐵捲門；不推定各樓層用途。'],
['east-sign',1.18,.025,[2.43,7.02,1.75],4.2,8.5,'2025年東面直招已嚴重褪色，淡褐台中市召會及下側淡紅區。'],
['west-sign',-1.20,.025,[2.43,7.02,1.75],4.2,8.5,'2025年西面較能辨識，白底褪紅台中市召會、淡紅底白色神岡會所。'],
['historic-sign',-.62,.06,[1.0,6.1,1.6],10.5,13.5,'2019西面與2021東面、2014橫牌：原紅白直招及神愛世人，這是歷史顏色復原。'],
['roof',-.22,.16,[.0,8.8,-.55],7.8,6.6,'3個可見樓層、屋頂藍灰方格女兒牆、第二層弧窗簷與第三層直窗簷；背面待核。'],
['context',.50,.08,[.0,5.6,-.9],22.8,15.3,'216東側角間長窗、灰捲門與側柱、220西側商家僅為背景；三個門牌不合併。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('skg-neighbor-context').visible=i===6;hall.getObjectByName('skg-current-sign').visible=i!==4;hall.getObjectByName('skg-historic-sign').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()