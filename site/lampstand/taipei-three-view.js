import * as T from '../vendor/three/three.module.min.js'
import {taipeiThree} from './taipei-three.js?v=2'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-25,48,35);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-26,right:26,top:35,bottom:-26,far:120});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=taipeiThree(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.13,.12,[-1,13.9,7],24,42,'2025 年 1 月街景核對：白磁磚塔柱、細長窗帶、凹入陽臺、前庭與階梯；背面及尺寸待核。'],
 ['entry',-.12,.035,[-1.2,3.2,11.3],21,10,'西側依序為輔助門、寬車門、人行門與長圍欄，前庭外側階梯有紅字神愛世人。'],
 ['roof',0,1.53,[-1,8,2],24,32,'屋頂、背面及精確尺寸未核實，僅供外觀示意。'],
 ['left',-.55,.10,[-1.5,6.3,11],23,23,'由 3 號巷內回望 1 號：左側窗帶、斜階梯、前庭與近旁灰色鄰房。鄰房僅為背景示意。'],
 ['right',.55,.10,[-1.2,6.3,11],23,23,'由另一斜角看塔柱、陽臺、車道與獨立人行門；未能看到完整右側及背面。'],
 ['plaque',0,.015,[4.75,2.85,11.67],4.1,2.6,'兩塊深色金字牌：臺灣福音工作全時間訓練中心、臺北市召會第三聚會所。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()