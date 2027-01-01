import * as T from '../vendor/three/three.module.min.js'
import {taiping} from './taiping-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=taiping(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.20,.15,[0,9.6,1.0],26,32,'公園側：四層可見樓身、右端灰色橫紋塔柱、開口塔頂、白色直招與神愛世人。'],
 ['entry',.15,.025,[-.4,2.3,8.0],13,7.0,'公園側入口：米色石框、玻璃門、深綠雨簷、左側直招及右方矮牆植物。'],
 ['rear',3.59,.15,[-.5,9.0,-3.9],20,29,'477巷55號背面：寬灰捲門、右側白色行人門及藍門牌、玻璃格窗、綠雨棚及雙色橫招。'],
 ['service',3.55,.07,[-.6,2.9,-9.2],12.8,8.8,'55號後側近看：車庫捲門和獨立白門，2025年12月街景實際確認。'],
 ['roof',.32,1.53,[0,8,0],18,22,'衛星與實景確認前後通行面、屋頂及塔樓；法定層數與精確尺寸待核。'],
 ['side',.63,.15,[0,9,1],23,27,'右側塔樓側牆及上部開口；相鄰房屋僅作背景，未攝細節簡化。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?11.5:idx===3&&c.aspect<.7?10.0:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("tpn-context").visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()