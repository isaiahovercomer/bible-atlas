import * as T from '../vendor/three/three.module.min.js'
import {donghai} from './donghai.js?v=31'
import {controls} from './controls20.js'
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,460),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement)
r.setPixelRatio(Math.min(devicePixelRatio,2))
const sky=new T.HemisphereLight(0xfff5ee,0xc3ccd6,1.66),sun=new T.DirectionalLight(0xffedcc,2.27)
sun.position.set(-22,54,38)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.026;Object.assign(sun.shadow.camera,{left:-22,right:22,top:29,bottom:-19,near:.5,far:122});sun.shadow.camera.updateProjectionMatrix()
scene.background=new T.Color('#bcd3dc')
const front=donghai().s,room=donghai(true).s
scene.add(front,room,sky,sun)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.78,.23,[-2.48,12,1],28,31,'國度大廈 B1 會所；招牌與門面據2025年12月街景重建。尺寸、背面、鄰房仍為推估。'],
 ['entry',-.77,.10,[-5.0,5.0,8.0],8.2,10.0,'2025年12月街景核實：斜向兩巷交會的轉角入口，橫招紅色包角、直招及雙扇金屬門。尺寸為推估。'],
 ['room',.45,.53,[.55,1,0],16.6,14,'依聚會照片繪製 B1 剖視。桌椅、投影牆與拉門為示意，非實測平面圖。'],
 ['roof',-.78,1.55,[-2.5,12,1],27,31,'屋頂配置與相鄰建築輪廓為推估。'],
 ['corner',-.88,.57,[-5.5,5.4,7.0],19,18,'從街口斜角看實體切角、兩側道路與隔街鄰房；道路寬度、建物輪廓為視覺推估。'],
 ['garage',-1.38,.16,[-5.0,1.7,-5.75],5,4,'依在地指正補上左巷車庫；入口位置、門型與深度仍待精確街景或測繪證實。']
]
let yaw,pitch,idx
function draw(){
 const [,,,target,w,h]=views[idx]
 cam.fov=idx===5?76:36;cam.updateProjectionMatrix()
 const distance=idx===5?7.35:Math.max(w*1.75/cam.aspect,h*1.98)
 const center=new T.Vector3(...target)
 cam.position.setFromSphericalCoords(distance,Math.PI/2-pitch,yaw).add(center)
 cam.lookAt(center);nav.render()
}
const nav=controls(r.domElement,cam,r,scene,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.006,-.05,1.565);draw()})
function select(i){
 idx=i;nav.reset();yaw=views[i][1];pitch=views[i][2]
 front.visible=i!==2;room.visible=!front.visible
 document.querySelector('footer small').textContent=views[i][6]
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 draw()
}
buttons.forEach((b,i)=>b.onclick=()=>select(i))
let initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()
