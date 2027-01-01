import * as T from '../vendor/three/three.module.min.js'
import {zhongyi} from './zhongyi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-55,70,50);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-46,right:46,top:48,bottom:-46,far:200});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=zhongyi(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.08,.15,[0,9,7],48,24,'2024 年 1 月兩處街景核對：白磁磚六開間、三排綠色格窗、上排細窗、深色寬屋簷及前庭。'],
 ['entry',-.08,.035,[-8.4,3.1,10],19,10,'正門偏左：入口兩側直式文字、四扇綠框玻璃門、寬綠雨棚、獨立人行門及金屬伸縮車門。'],
 ['roof',0,1.53,[0,8,0],48,28,'寬深色屋頂簷棚可見；屋面材料、後方配置、側背面及尺寸仍待核。'],
 ['left',-.47,.14,[-6,7,9],37,20,'左斜角：人行門、球燈門柱、玻璃門及綠色雨棚。左側完整立面受相鄰建物遮蔽。'],
 ['right',.43,.14,[4,7,9],41,20,'右斜角：三排凹入格窗、低窗遮板、端部空間與前院；右側完整立面待核。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?13:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==5)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===5){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()