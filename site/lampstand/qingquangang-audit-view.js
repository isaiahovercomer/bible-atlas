import * as T from '../vendor/three/three.module.min.js'
import {qingquangang} from './qingquangang-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003;
const {s:hall}=qingquangang(true);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.13,.14,[0,3.8,1.4],31.0,14.5,'2025年12月：仁愛西路1號院落、紅磚經文、左棟金字、左車庫及右門；門頂白牌褪色近乎不可辨。'],
['entry',.025,.05,[7.22,2.1,4.55],4.7,6.5,'2025年大門：米花崗石門柱、藍1號牌、白底直紅字、交疊圓環雙扇鐵門及上方褪色白牌。'],
['historic-sign',.035,.055,[7.22,3.08,4.75],4.8,6.0,'2018與2023年照片確認門頂紅白牌神愛世人；此為歷史招牌復原，非2025現況。'],
['gold-sign',-.07,.02,[-6.78,7.41,1.08],6.20,4.0,'2025年12月及2014歷史照片見左棟屋頂下金字耶穌是主，樓層用途未核。'],
['garage',-.14,.06,[-8.55,1.35,4.50],10.8,4.7,'左側車庫另有金屬雙扇門、淡色右至左車庫二字、白棚；紅牆你當豫備迎見神。'],
['wall',-.02,.01,[.705,1.05,4.65],13.3,4.1,'長紅磚牆由右至左：當信靠主耶穌，你和你一家都必得救。歷年照片核對，白字已部分脫落。'],
['courtyard',-.30,.70,[0,3.8,-1.5],27,16.0,'一層中央雙坡屋頂、前方藍柱遮棚、兩側較高結構；衛星輪廓估計，未攝入背面及用途待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('qg-neighbor-context').visible=i===6;hall.getObjectByName('qg-current-blank-sign').visible=i!==2;hall.getObjectByName('qg-history-sign').visible=i===2;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()