import * as T from '../vendor/three/three.module.min.js'
import {xinji} from './xinji.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-60,135,95);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-78,right:78,top:110,bottom:-78,far:340});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=xinji(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.22,.13,[0,46,10],49,134,'地上 22 層、地下 5 層具區志佐證；交叉核對 2013 年全高照片和 2023/2026 街景，確切尺寸及背面待核。'],
 ['entry',-.12,.04,[3,4.7,13.6],23,15,'主門：藍色弧形「信基大樓」、圓形旋轉玻璃門、紅色地毯、石材門牌及右側玻璃斜撐。'],
 ['roof',0,1.53,[0,47,0],49,48,'屋頂機房與背面未實測，僅供概略外觀示意。'],
 ['left',-.6,.15,[0,46,10],46,132,'玻璃帷幕、淺色水平帶與頂部深色內凹帶，依正面及斜向實景建模。'],
 ['side',1.57,.035,[18.3,2.3,-4.8],12,7,'2019 年 466 號側門照片：石框及雙組玻璃門、綠色福音書房招牌；精確側門位置及現況待核。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;const neighbor=hall.getObjectByName('xj-neighbor-context');if(neighbor)neighbor.visible=i!==4;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==5)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===5){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()