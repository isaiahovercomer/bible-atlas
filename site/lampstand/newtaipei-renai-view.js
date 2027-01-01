import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiRenai} from './newtaipei-renai.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiRenai(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.14,.035,[0,7.4,1.0],38.0,27.0,'會所金字、綠雨棚與紅磚門；上方永新大廈是五層共享住宅。'],
['entry',.01,.015,[-7.1,3.05,6.3],13.2,6.5,'金字「新北市召會永和區仁愛會所」在淺綠磁磚門楣，非屋頂。'],
['gate',-.05,.03,[-7.1,1.55,8.25],12.7,4.9,'紅磚柱與橫楣、銀色拱形格柵雙門、1號牌及右側灰網。'],
['tower',.02,.18,[0,9.1,6.3],10.0,15.0,'樓梯深藍紫色磁磚與銀白直字「永新大廈」；共用入口。'],
['east',-1.12,.28,[-8.8,7.35,1.2],17.5,19.5,'40巷東側米色磁磚及凸出窗籠；不把上層住宅視為會所。'],
['west',1.26,.28,[8.2,7.35,0],17.0,19.5,'西側白色封窗及米色牆，後方狹巷未完整覆蓋。'],
['roof',.60,.91,[0,11.25,0],38.0,28.0,'並列淺綠屋面、中央樓梯屋突依航照近似；無佐證屋頂招牌不增添。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt22-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
