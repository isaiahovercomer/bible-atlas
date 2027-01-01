import * as T from '../vendor/three/three.module.min.js'
import {fengjia} from './fengjia-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=fengjia(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.44,.12,[0,8.25,3.4],20.5,21.5,'2024年12月三向街景：米褐四層共享樓身，白窗框、屋頂退縮露臺。'],
['entry',-.06,.02,[-3,1.83,4],12.2,5.35,'左側雙玻璃門、旁側暗門，中央窗簾與低牆白欄杆，右側另有玻璃門。'],
['north-sign',1.39,.04,[-7.45,8.2,5.2],4.7,7.0,'北側來向：白底褪色紅字台中市召會，紅底逢甲會所。'],
['south-sign',-1.39,.04,[-7.45,8.2,5.2],4.7,7.0,'南側來向：同一突出直招另一面。'],
['upper',.11,.14,[0,11.1,3.55],17.2,12,'第二層深窗與米色直肋，上部連續白框窗，頂部金屬簷及退縮露臺。'],
['verse',.02,.02,[-5.12,3.87,4.55],5.5,2.2,'紅白橫招：神愛世人，下方台中市召會 逢甲會所。'],
['context',.18,.06,[0,8,3.55],25.3,20.6,'左右鄰店及街面僅作背景，不推定整棟使用權。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('fj-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
