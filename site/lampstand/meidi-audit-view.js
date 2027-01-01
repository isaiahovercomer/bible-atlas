import * as T from '../vendor/three/three.module.min.js'
import {meidi} from './meidi-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=meidi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.12,.07,[0,2.45,1.2],17.0,6.4,'僅可核實的公共圍牆、鐵花門廊及雨遮局部，不是完整聚會建築。'],
['entry',-.06,.01,[-5.8,1.45,1.5],4.3,3.7,'2020業主活動照片與2025街景可見相同石框、鐵花及淺棕磚；現行出入口動線待核。'],
['grille',.04,.02,[.0,2.12,1.55],12.1,3.0,'公共圍牆上的葉形鐵花長格窗與淺棕水平磚。'],
['railing',-.14,.08,[.55,3.76,1.5],12.7,3.4,'上方獨立曲形鐵格、石柱及淺棕磚片。'],
['canopy',.28,.18,[4.77,4.0,.80],6.6,3.8,'右側可見的玻璃雨遮局部；後方住宅不繪製。'],
['porch',-.18,.03,[0,1.74,1.7],10.2,5.2,'2020年11月業主公開活動照片：石樑、方柱、步階、亮色地磚與懸吊天花的獨立參考，並非完整室內或與圍牆相接的動線。'],
['context',-.47,.13,[0,2.45,1.1],17.2,6.8,'2025年12月南側斜角；不描繪鄰居住宅、車牌、人像或其他未核建物。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('md-public-boundary').visible=i!==5;hall.getObjectByName('md-porch-reference').visible=i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
