import * as T from '../vendor/three/three.module.min.js'
import {wufeng} from './wufeng-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=wufeng(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.05,.13,[0,8.9,0],30,29,'樹仁路與育智街轉角：五層可見樓身、弧窗、屋頂白欄、兩側金字與紅白弧形招牌；2026年11月實照。'],
 ['entry',.015,.025,[0,3.1,7.0],13.2,9.2,'主門：圓柱、寬黑鐵格門、左右狹格門，紅白曲面招牌「台中市召會／THE CHURCH IN TAICHUNG 霧峰會所」。'],
 ['east',2.32,.06,[9.5,10,-1.45],12,19,'育智街東側金字長招：神愛世人／台中市召會霧峰會所，2025年11月街景清楚可見。'],
 ['left',-.66,.12,[-2,8.5,2],24,24,'樹仁路側：左金字「耶穌是主」與獨立紅白直招，白色窗籠與灰色水平帶。'],
 ['roof',.04,1.52,[0,8,-1],25,25,'衛星顯示圓角及兩面道路；五層為可見層，未實測法定層數、尺寸、屋頂設備與內部。'],
 ['right',.68,.13,[2,8.5,2],24,24,'育智街側：右金字「神愛世人」、側面白格柵窗及下方狹格門。相鄰商住屋不作會所本體。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?12.5:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("wf-context").visible=i===3||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()