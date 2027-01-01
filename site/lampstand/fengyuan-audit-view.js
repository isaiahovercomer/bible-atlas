import * as T from '../vendor/three/three.module.min.js'
import {fengyuan} from './fengyuan-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,far:200});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=fengyuan(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.44,.16,[0,13,-10],30,40,'西安街93號：粉褐磚、六個可見層、雙塔屋頂、左側金字、右側雙面經文直招與前門雨棚。'],
 ['entry',.02,.045,[0,2.05,-1.0],14.3,6.8,'銀色捲門、右側獨立行人門、93號、木牌、左斜坡、灰階梯、雨棚與花臺。'],
 ['east-sign',-1.19,.03,[7.3,7.8,2.15],4.7,7.50,'東向白底紅字「神愛世人」；2024年東方街景可見。'],
 ['west-sign',1.28,.025,[7.3,7.8,2.15],4.7,7.50,'西向白底紅字「耶穌是主」；2024年西方街景可見，兩面不相同。'],
 ['gold',.02,.05,[-4.45,10.15,-3.3],8.4,12.0,'左壁九個立體金字「台中市召會豐原會所」。'],
 ['lane',-1.41,.18,[-6.9,7.65,-17.0],32,20,'2025年西安街91巷：三扇米灰捲門、上方通風孔、石框、窗欄與前部配電箱。'],
 ['roof',.13,.17,[0,23.7,-7],18,13.0,'2022／2024／2025街景：不等高雙塔與中間凹部，右塔頂欄杆；屋頂精確配置待核。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360);const fit=c.aspect<.7?(idx===0?28:idx===1?15:idx===5?29:w):w;const dist=Math.max(fit/(2*f*c.aspect),h/(2*f))*1.08;const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('fy-street-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()