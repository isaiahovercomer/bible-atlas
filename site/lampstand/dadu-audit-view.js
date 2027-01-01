import * as T from '../vendor/three/three.module.min.js'
import {dadu} from './dadu-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=dadu(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.25,.035,[0,2.25,2.6],9.7,8.8,'2026年1月｜490號獨立門面、紅白神愛世人和右側突出懸招。'],
['entry',-.04,.02,[0,1.85,3.05],7.8,6.9,'銀色水平格柵捲門與右側人行扇、深色石柱、490門牌及玻璃內門。'],
['front-sign',0,.015,[0,3.65,2.9],7.4,6.0,'以2020年11月清晰正面補足兩端紅底花飾，2026年橫牌仍在。'],
['north-sign',-1.08,.04,[3.04,3.72,3.83],3.7,5.2,'北面紅白懸招：台中市召會／大肚會所，2026年1月街景確認。'],
['south-sign',1.18,.04,[3.07,3.72,3.83],3.7,5.2,'南面懸招部分被樹及電桿遮擋；同牌版式推估，不作逐字核實主張。'],
['context',-.15,.02,[6.5,2.3,2.7],22.4,10,'490（左）、488（中）、486（右，洗衣店）不同門牌；後二者不屬會所。'],
['host',-.15,.03,[6.5,11.5,-.3],24,32.8,'上方白磚、半圓藍灰陽臺及可見七層住宅僅背景，會所已確認的是490號門面。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ddu-neighbor-context').visible=[5,6].includes(i);hall.getObjectByName('ddu-host-context').visible=i===6;hall.getObjectByName('ddu-street-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
