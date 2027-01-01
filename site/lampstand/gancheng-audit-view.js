import * as T from '../vendor/three/three.module.min.js'
import {gancheng} from './gancheng-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9)
sun.position.set(-40,70,65);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:220});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
const {s:hall}=gancheng(true);s.add(hall,sun,sky)
const buttons=[...document.querySelectorAll('footer button')]
const views=[
 ['outside',.025,.10,[26.3,11,0],95,28,'歷史舊址：2024年街景、2025年舊址照確認干城站旁六層公園大廈；現聚會地址待核實。'],
 ['entry',.035,.025,[14.7,11.9,9.5],13.4,6.4,'四樓招牌近看：右片台中市召會及英文，左片神愛世人、干城會所4F（2025年舊址近照核實）；省略商家遮擋直招。'],
 ['roof',0,1.53,[25,10,0],91,38,'衛星確認長條樓向北伸展、雙十路西側，屋面與精確輪廓待核，非實測。'],
 ['left',-.60,.10,[-5,9.5,7],43,24,'南端斜望：首層長騎樓、店門與干城站；40、44號專屬入口及通往四樓路線待核。'],
 ['right',.56,.11,[30,10,6],62,23,'北側斜望：白磚帶、窗框及不同年代金屬格籠；遮擋招牌的商家直招只是背景。']
]
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false
function draw(){
 const [,,,at,w,h]=views[idx];const f=Math.tan(c.fov*Math.PI/360)
 const fitWidth=idx===1&&c.aspect<.7?11:w
 const dist=Math.max(fitWidth/(2*f*c.aspect),h/(2*f))*1.08
 const target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target)
 s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()
}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName("gc-context").visible=i!==1;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==5)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===5){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;b.textContent=night?'日景':'夜景';draw()}else select(i)})
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'))
select(Math.max(0,initial));nav.resize()