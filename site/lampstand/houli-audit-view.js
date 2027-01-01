import * as T from '../vendor/three/three.module.min.js'
import {houli} from './houli-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=houli(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.30,.04,[.50,6.0,-2.1],10.7,15.4,'2026年公安路293號有后里會所實體招牌；本模型只呈現此處外觀，現行聚會地址仍待核。'],
 ['entry',.02,.005,[.3,1.7,-1.6],8.8,5.2,'293號門牌、黑色石材門柱、藍灰玻璃門、花磚入口及商業文字；使用樓層未核。'],
 ['east-sign',-.98,.045,[4.10,1.60,1.63],2.6,4.15,'東南方向：紅字耶穌是主，旁有重複褪字欄；底部藍字台中市召會、后里會所。'],
 ['west-sign',1.30,.055,[4.10,1.60,1.63],2.6,4.15,'西北方向：紅字神愛世人，白底A形落地牌；另一面文字不同。'],
 ['terrace',.25,.07,[0,7.5,-2.5],8.9,8.25,'藍色玻璃欄杆、3層可見立面、弧形窗臺與2024／2026可見屋頂雨棚。'],
 ['context',.34,.08,[-1.6,6.0,-2.6],19,15.4,'左291號雨棚、右側鐵皮捲門為鄰棟，未確認會所使用；293號右側銀欄與窗有實景證據。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360);const fit=c.aspect<.7?(idx===0?10.7:idx===1?8.8:idx===5?19:w):w;const dist=Math.max(fit/(2*f*c.aspect),h/(2*f))*1.1;const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('hl-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()