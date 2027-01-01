import * as T from '../vendor/three/three.module.min.js'
import {fuxing} from './fuxing-audit.js?v=2'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=await fuxing(true);const fill=new T.DirectionalLight(0xfff6ec,.95);fill.position.set(15,40,-55);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.32,.18,[0,24,2],63,70,'復興大樓：13層地上樓身、入口退縮、街側屋頂「耶穌是主」。2025年10月街景核對。'],
 ['entry',.32,.035,[1,4.2,19],14,11,'479號入口：弧形門額、台中市召會中英字、雙扇欄杆鐵門、右側高招牌與石碑。'],
 ['rear',3.13,.16,[0,24,-13],55,69,'2023年鐵路側照片：屋頂「神愛世人」、兩側塔柱、成組後窗、空調及五段綠色弧形雨棚。'],
 ['roof',.12,1.53,[0,20,0],48,45,'衛星核對建築退縮與方向；屋頂尺寸、內部與地下二層未實測。'],
 ['left',-.70,.14,[0,23,3],57,66,'街側左方：窄門與前方非會所店屋分開；側牆未攝入區域簡化。'],
 ['right',.72,.15,[1,23,3],57,66,'街側右方：獨立白色支架招牌、深色石碑；鄰店不屬會所。'],
 ['front-sign',0,.045,[0,46.0,7.4],18.5,8.0,'街側「耶穌是主」：原有書法紅褐字、密集白色豎格、四座上方照明；對照2025年10月兩個實景視角。'],
 ['rear-sign',Math.PI,.045,[0,46.0,-14.3],18.5,8.0,'鐵路側「神愛世人」：磚紅褐書法字、白色豎格與四個燈架；2023年6月鐵路側實照核對。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("fx-context").visible=i!==1&&i!==2&&i!==6&&i!==7;hall.getObjectByName("fx-front-roof-sign").visible=i!==7;hall.getObjectByName("fx-rear-roof-sign").visible=i!==6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==8)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===8){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.23:.95;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()