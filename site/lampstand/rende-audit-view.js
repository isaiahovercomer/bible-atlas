import * as T from '../vendor/three/three.module.min.js'
import {rende} from './rende-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=rende(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.20,.14,[0,4.8,3.2],15,18,'信義街105巷60號：2022、2024街景確認紅白弧形雨棚招牌、兩層入口與外梯；左右住戶僅為背景。'],
 ['entry',.02,.02,[0,3.4,7.75],6.8,8.4,'上方「台中市召會／仁德會所」、下方「神愛世人」、右側石階及60號藍門牌。'],
 ['roof',0,1.53,[0,4,1.8],12,20,'衛星核對巷弄方位與覆蓋屋頂；實際戶界、未攝背面及尺寸待核。'],
 ['left',-.48,.08,[0,4.4,5.2],14,16,'左側為62號相鄰住宅；60號左半的弧形白格柵與下方玻璃鋁門。'],
 ['right',.48,.09,[0,4.4,5.2],14,16,'右側為58號相鄰住宅；本戶獨立石階、紅磚側牆、銀色扶手及上層門。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?6.6:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("rd-context").visible=i===3||i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==5)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===5){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()