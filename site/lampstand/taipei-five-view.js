import * as T from '../vendor/three/three.module.min.js'
import {taipeiFive} from './taipei-five.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=taipeiFive(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.25,.20,[0,7.5,.3],25,24,'永吉路200巷42號1樓會所，5R共享樓身與雙色招牌；上層戶別與背面待核。'],
['entry',.14,.015,[.00,1.80,8.25],16.0,7.2,'42號右柱門牌，左右金屬捲門、中央帶簾玻璃窗門、金屬雨棚與盆栽；右鄰40號另有紅雨遮。'],
['sign',.06,.055,[0,3.85,8.76],13.8,5.7,'白底紅字「台北市召會」、粉紅底白字「第五聚會所」；橫牌設於一樓金屬棚上。'],
['sign-north',1.22,.035,[-5.9,6.37,8.80],3.40,4.7,'2025年4月40號北側街景：同一直牌白底紅字神愛世人。'],
['sign-south',-1.24,.035,[-5.9,6.37,8.80],3.40,4.7,'2025年10月45號南側街景：神愛世人，三組金屬斜支架，位於橫牌左端。'],
['upper',.20,.10,[0,9.0,7.60],16.2,15.6,'共享樓身米灰小磚、綠色雨棚、金屬窗籠、右側半圓格窗與空調；非整層會所。'],
['roof',.32,1.00,[0,12.0,0],22,23,'建管圖5R及航空圖深灰、淺灰屋面；屋頂分界、精確尺寸和未攝入背面仍待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('t5-neighbor-context').visible=[1].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
