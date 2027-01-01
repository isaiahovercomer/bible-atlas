import * as T from '../vendor/three/three.module.min.js'
import {jifeng} from './jifeng-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=jifeng(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.08,.14,[0,5.8,5.3],14.5,20.7,'吉峰東路78之5號：三層可見樓身、右屋頂突出量體、紅白長招及前院紅白直招。2026實照。'],
 ['entry',.24,.045,[0,2.35,7.8],10.9,6.8,'左藍鐵捲門、右鋁框菱格玻璃門；弧形綠門簷與紅白雙語長招。'],
 ['sign',.00,.01,[-2.92,2.13,10.78],2.25,3.85,'前院短牆獨立直招：左米白紅字「台中市召會」，右紅底白字「吉峰會所」。'],
 ['left',-.58,.13,[-1,5.4,1.4],14,15,'左側綠色平雨棚及藍鐵捲門；鄰房僅示意背景。'],
 ['roof',.05,1.3,[0,5,-.2],15,26,'2014街景所見右側屋頂突出量體；背面、法定層數與精確尺寸待核。'],
 ['right',.6,.12,[.8,5.3,1.4],14,15,'右側鋁框菱格玻璃門及上層白格窗；鄰房歸屬不確定。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?10.9:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),(idx===0&&c.aspect<.7?14.5:h)/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("jf-context").visible=i===3||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()