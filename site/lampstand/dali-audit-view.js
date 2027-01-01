import * as T from '../vendor/three/three.module.min.js'
import {dali} from './dali-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=dali(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.40,.15,[0,4.2,4.7],11.8,16.7,'26號米褐色三層排屋，灰色捲門、綠雨棚、左側紅白直招。2025年11月街景。'],
 ['entry',.14,.02,[0,1.8,6.2],8.8,5.4,'一樓寬與狹灰色鐵捲門、綠色門簷與方磚入口。24號金色門不屬本會所。'],
 ['sign',1.37,.03,[-3.63,5.21,6.75],2.5,5.4,'招牌白底紅字「台中市召會」、紅底白字「大里會所」，2020近照與2025街景確認。'],
 ['left',-.54,.12,[-1,4,3.1],12,15,'米褐小磚、紅褐窗框與左緣突出招牌。東鄰新樓只是街廓背景。'],
 ['roof',.08,1.32,[0,4,-2],11,21,'衛星估計屋面；正面三層可見，法定層數、側背與實測尺寸待核。'],
 ['right',.62,.11,[.4,4,3.4],11,14,'二樓白鐵花形窗籠與綠雨棚。西鄰24號深灰外觀不屬於會所。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=c.aspect<.7?(idx===0?14.8:idx===1?9.8:w):w
 const dist=Math.max(fitWidth/(2*f*c.aspect),(c.aspect<.7?(idx===0?13.5:idx===2?6.8:h):h)/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("da-context").visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()