import * as T from '../vendor/three/three.module.min.js'
import {dongshi} from './dongshi-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=dongshi(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.31,.035,[.25,5.75,-.7],8.1,14.7,'119號：米灰橫磚、上下兩層深色窗籠與白花瓶欄杆、三塊招牌及銀灰捲門。'],
 ['entry',.03,.02,[0,1.7,-.65],6.75,4.8,'119號地面：大、小兩段銀灰捲門、灰磚柱、上部兩台室外機；不把鄰棟117、121的門當會所。'],
 ['nw-sign',-1.18,.025,[2.87,6.81,.64],3.8,7.4,'西北面：白底紅字台中市召會，下方紅底白字東勢會所。'],
 ['se-sign',1.18,.025,[2.87,6.81,.64],3.8,7.4,'東南面：同為白底紅字台中市召會，下方紅底白字東勢會所。'],
 ['scripture',.02,.02,[0,3.91,-.38],6.5,2.9,'119正面橫招：「神愛世人」白底紅書法，左紅色圓徽輪廓。'],
 ['context',-.20,.07,[0,6.1,-1.2],19,15.7,'街廓對照：117白色窗欄，119深色窗籠，121灰陽臺與屋頂房。兩側僅背景，不是會所。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360);const fit=c.aspect<.7?(idx===0?8.1:idx===1?6.75:idx===5?19:w):w;const dist=Math.max(fit/(2*f*c.aspect),h/(2*f))*1.10;const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ds-neighbor-context').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()