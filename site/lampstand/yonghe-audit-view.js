import * as T from '../vendor/three/three.module.min.js'
import {yonghe} from './yonghe-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-25,48,35);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-26,right:26,top:35,bottom:-26,far:120});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=yonghe(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.12,.15,[0,11,4],29,27,'2025 年 1 月多角街景及 2019 中研院照片：紅磚外牆、四片神愛世人直招、內縮窗格、招牌及開放前廊。'],
 ['entry',.03,.035,[1.7,3.3,6.8],26,10,'正面紅字白邊招牌、凹入正門、紅石柱、二階石梯及左側斜坡，右前臨時請勿停車牌。'],
 ['roof',0,1.53,[0,9,0],28,23,'從街景可見屋頂金屬框架；實際屋面及背面、深度尚未核實。'],
 ['left',-.53,.12,[-3,7.8,6],26,19,'左斜角：四格直招、紅磚花臺與斜坡、玻璃正門；鄰屋綠色遮棚不屬會所。'],
 ['right',.51,.12,[1,7,6],27,19,'右斜角：大面凹窗、紅石柱、凹入右窗口與臨時告示；右側完整牆面受鄰房遮蔽。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?15:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==5)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===5){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()