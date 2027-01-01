import * as T from '../vendor/three/three.module.min.js'
import {jungong} from './jungong-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003
const {s:hall}=jungong(true);const fill=new T.DirectionalLight(0xfff5eb,.85);fill.position.set(35,45,-30);s.add(hall,sun,sky,fill);hall.updateMatrixWorld(true);const signLights=[];hall.traverse(o=>{if(o.name==="jg-luminous-lens"){const l=new T.PointLight(0xfff4d6,0,6.0,2);o.getWorldPosition(l.position);l.position.z+=.18;s.add(l);signLights.push(l)}})
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',-.22,.10,[0,12,8.7],24.0,38.0,'環中東路二段431號：六層可見五陽臺、左高塔、白字屋頂招、灰石門廳。2022及2025照片。'],
 ['entry',.10,.025,[.8,2.10,12.1],14.5,8.8,'2022年玻璃正門、黑框透明雨遮、左獨立人行門、431字牌及北側格柵門。'],
 ['closed',.08,.03,[.8,2.10,12.1],14.5,8.8,'2025年5月米白捲門關閉狀態；切換重現，不表示現在開閉。'],
 ['north',-1.52,.10,[-7.0,12,-.2],31,36,'2025年12月軍福十路北側：東白實牆、中開窗、塔身白色橫分帶、屋頂棚，南鄰非會所。'],
 ['sign',.01,.025,[-5.68,20.74,12.62],5.9,13.6,'塔招：深灰豎格、白色「台中市召會」與「軍功會所」及紅米白圓徽、上下燈。'],
 ['roof',-.05,.12,[1.81,21.9,11.95],13.0,6.7,'屋頂白色「神愛世人」在深灰橫格上，四盞招牌燈及植物；2025年12月高架街景佐證。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=c.aspect<.7?(idx===0?27:idx===1||idx===2?16:idx===3?34:w):w
 const dist=Math.max(fitWidth/(2*f*c.aspect),(c.aspect<.7?(idx===0?32:idx===4?17:idx===5?9:h):h)/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("jg-context").visible=false;hall.getObjectByName("jg-optional-shutter").visible=i===2;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';hall.traverse(o=>{if(o.name==='jg-luminous-lens')o.material.emissiveIntensity=night?3:0});signLights.forEach(l=>l.intensity=night?8:0);draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()