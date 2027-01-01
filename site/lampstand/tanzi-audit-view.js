import * as T from '../vendor/three/three.module.min.js'
import {tanzi} from './tanzi-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=tanzi(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.16,.07,[-.15,4.45,-.1],8.8,13.0,'43號：三片青綠門、褪紅門楣、上方金字及右側紅白突出直招。住宅上部僅背景。'],
 ['entry',.04,.02,[-.08,1.85,.25],6.9,5.65,'青綠色玻璃門與背後捲門、中央藍圓徽、淡綠腰線；門楣文字由2018街景核對。'],
 ['sign',-1.32,.025,[2.56,7.72,.94],2.65,5.7,'右直招米白紅字「台中市召會」與紅底白字「潭子會所」，上端紅底圓徽。'],
 ['gold',.02,.03,[0,6.42,.18],6.7,3.7,'金字「神愛世人」2012街景完整可見，2025左字遭鄰店白招遮蔽；此處獨立呈現。'],
 ['building',.22,.09,[-10.2,25.0,-5.0],35,65,'上方國際村住宅塔：公開社區資料地上16層，僅為背景，不代表會所使用樓層。'],
 ['context',-.28,.04,[-4.1,4.0,0],17,14,'左鄰綠色布雨棚及白色公司招、右側綠罩通道均非已證實會所用途；不作車庫。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=c.aspect<.7?(idx===0?9.4:idx===1?7.4:idx===4?36:idx===5?18:w):w
 const dist=Math.max(fitWidth/(2*f*c.aspect),(c.aspect<.7?(idx===0?13:idx===2?7.2:idx===4?62:h):h)/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("tz-neighbor-shop-context").visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()