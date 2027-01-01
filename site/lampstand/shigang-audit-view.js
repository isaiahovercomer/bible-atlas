import * as T from '../vendor/three/three.module.min.js'
import {shigang} from './shigang-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-35,40,55);fill.position.set(30,25,-25);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,far:150});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.06;sun.shadow.bias=-.0003;
const {s:hall}=shigang(true);s.add(hall,sun,sky,fill);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.28,.07,[0.5,3.5,5.1],10.8,12.2,'2014年7月歷史街景：舊址掛有紅白雙色石岡會所招牌；現行聚會地址待核。'],
['entry',-.05,.01,[0,1.7,9.0],7.0,5.7,'歷史照片的灰色鐵捲門、右側布簾、米灰小磚及共同金屬騎樓；非現今入口。'],
['sign',-1.18,.025,[2.62,5.25,9.08],3.0,3.6,'2014年東向街景見白底紅字台中市召會、紅底白字石岡會所；未推測另一面。'],
['upper',-.30,.09,[0,5.3,7.8],7.1,5.8,'二層街屋、連續上窗、窗格、屋檐、外挑金屬架；實際尺寸與背面待核。'],
['context',-.45,.11,[0,3.7,5.0],19.5,11.1,'相鄰商家僅為尺度背景，不屬會所；2017年招牌已不見，勿依舊址聚會。'],
['roof',-.55,.80,[0,4.0,2.4],10.6,13.8,'OSM二層建物輪廓提供舊址參考；後側與屋頂未直接查證，僅估計。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.1,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('sg-neighbor-context').visible=i===4;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==6)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===6){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()