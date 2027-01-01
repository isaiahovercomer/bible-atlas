import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiWensheng} from './newtaipei-wensheng.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiWensheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.24,.06,[0,3.95,9.8],11.8,10.2,'文聖街190號，一樓會所；上層為共用華廈住宅，僅展示本開間。'],
['entry',.02,.02,[0,1.65,10.25],8.8,5.3,'一樓黑捲門、左窄玻璃入口、方柱和騎樓。'],
['north',1.15,.03,[3.2,3.64,11.22],3.9,3.3,'北面白底深紅橫字「神愛世人」，2024年10月街景。'],
['south',-1.13,.03,[3.03,3.64,11.22],3.9,3.3,'南面白底深紅橫字「耶穌是主」，2025年5月街景。'],
['sign',.00,.03,[0,3.32,10.15],7.5,3.1,'主招牌深紅字「新北市召會 文聖聚會所」。'],
['context',.28,.12,[0,3.7,9.0],20.0,10.9,'一樓中間開間為會所，左右相鄰店面及上方住戶皆非會所。'],
['roof',.36,.40,[0,11.6,2.8],26.5,27.0,'七層共用住宅的白灰磁磚、鐵窗、平屋頂；無佐證屋頂標語。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt9-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
