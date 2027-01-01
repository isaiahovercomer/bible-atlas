import * as T from '../vendor/three/three.module.min.js'
import {renhua} from './renhua-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=renhua(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.36,.13,[0,5.5,4.6],12.9,20.2,'工業二路39號：白磁磚藍框、兩列白窗籠、銀門與灰色屋頂雨棚；2025年11月街景。'],
 ['entry',.06,.018,[0,1.8,5.25],6.5,4.6,'銀色寬捲門、右側獨立銀門、門上39號藍牌；41號布雨棚非本體。'],
 ['east-sign',-1.53,.025,[2.4,5.57,6.4],2.7,5.8,'35號方向可見深紅直式「台中市召會」及紅底白字「仁化會所」。'],
 ['west-sign',1.43,.025,[2.4,5.57,6.4],2.7,5.8,'41、45號方向可見褪色偏橘紅的同一招牌另一面。'],
 ['roof',-.15,1.36,[0,5,-2.1],10,22,'頂層金屬雨棚、矮牆及衛星屋面；法定樓層、背面與尺寸待核。'],
 ['context',-.18,.12,[1.5,5.15,4.4],18.5,20.2,'37粉磚及41相連藍白外牆作鄰棟外部對照；41號歸屬未確認，不納入會所本體。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=c.aspect<.7?(idx===0?14:idx===1?7.8:w):w
 const dist=Math.max(fitWidth/(2*f*c.aspect),(c.aspect<.7?(idx===0?15:idx===2||idx===3?7.0:h):h)/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("rh-context").visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()