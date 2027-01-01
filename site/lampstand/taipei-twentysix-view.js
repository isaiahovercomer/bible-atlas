import * as T from '../vendor/three/three.module.min.js'
import {taipeiTwentysix} from './taipei-twentysix.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiTwentysix(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.27,.18,[0,11.25,1.05],37.0,34.8,'紅磚U形共享建物、5R中央、6R後退與8R玻璃塔；2樓會所。'],
['entry',.035,.015,[-1.5,2.73,8.65],13.2,6.0,'紅磚牆金色凸字台北市教會、右第廿六／聚會所，2019與2025互證。'],
['towers',.31,.50,[0,15.0,6.0],27.9,23.2,'左右高塔直列玻璃、少數外推窗，中央退縮陽臺與薄綠棚。'],
['second',.08,.10,[0,4.8,8.42],19.8,7.8,'二樓連續銀框長窗、綠曲棚與冷氣；官方會址二樓。'],
['yard',-.38,.13,[-3.55,1.70,10.10],15.8,8.2,'共享紅磚柱黃球燈、黑鐵花樣欄、院內樹與空調，專屬入口待核。'],
['shop',.26,.055,[3.20,2.16,9.17],15.1,6.6,'右側粉紅美廉社獨立商家，明確區隔金字會所牌。'],
['roof',.60,1.0,[0,17.5,0],32,27,'中央後退階層及綠棚依街景近似，未證實屋頂經文牌或設施。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t26-neighbor-context').visible=i===0||i===4||i===5;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
