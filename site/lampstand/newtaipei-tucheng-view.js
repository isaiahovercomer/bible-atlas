import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiTucheng} from './newtaipei-tucheng.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiTucheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.35,.15,[0,14.6,0],28,40,'中央天下九層共用大樓，六會所地址為3樓。'],
['entry',.10,.02,[0,1.75,8.0],17.5,6.9,'一樓另營商家粉招、鐵捲門與騎樓，非已證實會所入口。'],
['sign',.51,.04,[-.85,10.1,7.7],17.5,11.5,'左側淡灰直招紅字「耶穌是主」，第三層上緣白字。'],
['south',-1.15,.12,[-6.45,12.5,0],20,27,'南側鐵格窗籠與綠雨棚；背面實景仍待核。'],
['north',1.32,.15,[6.45,15,0],19,31,'北側灰藍磁磚、高層小窗及冷氣。'],
['floor',.04,.02,[0,8.55,7.4],15.3,7.0,'官方確認三樓；白字「神是愛 神是光」，玻璃窗帶。'],
['roof',.37,1.05,[0,29,0],21,22,'航照灰色平台及小型構造、空框架，未見會所屋頂招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt6-neighbor-context').visible=[1].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
