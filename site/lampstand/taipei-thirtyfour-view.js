import * as T from '../vendor/three/three.module.min.js'
import {taipeiThirtyfour} from './taipei-thirtyfour.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiThirtyfour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.18,.22,[0,19.5,2],45,55,'和平東路福祿壽大廈12樓宿主、米灰外牆及深褐百葉；會所地址僅3樓。'],
['entry',.02,.04,[-.5,1.9,9.5],8.3,5.1,'5/7號共用黑石入口、深色階梯及銀灰門；未見獨立會所招牌。'],
['address',.10,.03,[1.11,2.13,10.41],3.6,3.3,'同柱5與7號門牌；3樓會址依官方名錄，不把一樓商家當會所。'],
['floor',.06,.04,[0,8.9,10.3],26,11.8,'第三樓在深灰基座上方的第一排住宅式窗列；確切戶界未核，未整層標示。'],
['shops',-.06,.06,[0,3.12,9.6],29,9.2,'2025年一樓雪坊、weme及康是美招牌；二樓WorkDo藍牌與白直簾皆是公共外觀，不是會所。'],
['facade',-.18,.13,[0,20.8,10.3],30,39,'灰米小方磚、兩條深褐百葉及多排藍綠窗。'],
['roof',.86,.67,[0,25,0],47,51,'衛星見淺灰屋面、中央深灰樓梯屋突及白水箱；未見屋頂宗教牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t34-context').visible=true;hall.getObjectByName('t34-roadside-trees').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
