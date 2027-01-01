import * as T from '../vendor/three/three.module.min.js'
import {taipeiEighteen} from './taipei-eighteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiEighteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.69,.07,[0,7.7,2.5],30.0,27.8,'北端耶穌是主、南端神愛世人；雙面各四片白底紅字方盒，上層為共享住宅。'],
['entry',-.06,.03,[0,2.2,8.3],20.5,7.1,'43、45、47號共用門面、深色橫柵、淺藍灰弧棚及南端矮牆；官方45號。'],
['north',-1.10,.04,[-9.1,5.72,9.1],6.8,7.4,'北端四片方盒：耶穌是主，雙面均為白底紅字。'],
['south',1.10,.04,[9.1,5.72,9.1],6.8,7.4,'南端四片方盒：神愛世人，雙面白底紅字。'],
['northside',-.91,.11,[0,6.5,5.2],29.0,24.0,'37號觀察點向南，兩組招牌北面同文；上層凸出鐵籠。'],
['southside',.91,.11,[0,6.5,5.2],29.0,24.0,'51號觀察點向北，兩組招牌南面同文；相鄰通道非會所專屬。'],
['roof',.68,.85,[0,11.8,0],27.0,24.9,'5層與退縮6R屋面概略，後方未完整核實；不添加屋頂招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t18-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
