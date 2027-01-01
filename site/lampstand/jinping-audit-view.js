import * as T from '../vendor/three/three.module.min.js'
import {jinping} from './jinping-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=jinping(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.20,.095,[-2.0,21.2,12.0],65,62,'共享中商新村福星公寓大廈，市府證實地上14層；4樓戶別未核。'],
['entry',-.25,.01,[-7,3.1,21],41,13.3,'2025年12月公用中庭、低牆及右方車庫坡道；不是已證實會所入口。'],
['west',-.72,.08,[-17,20.0,6.0],33,47,'西翼沿五權路500巷，2023年舊面與2025整建後南端對照。西側最新細節待核。'],
['courtyard',-.22,.04,[-5.6,21.0,8.2],45,52,'U形內院、白牆、藍灰陽臺與木色直柵，2025年12月街景。'],
['upper',.22,.16,[-2.0,36.0,10],53,21,'14層頂部深灰屋緣；未見可證實的召會屋頂招牌。'],
['garage',.32,.01,[7.8,2.1,32],15,7.4,'右側共用車庫坡道及公共地面層；不推定通往錦平小區動線。'],
['context',-.20,.12,[-2,20.3,15],67,54,'錦平街及五權路500巷旁的共享住宅，非整棟會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('jp-context-street').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
