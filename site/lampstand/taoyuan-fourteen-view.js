import * as T from '../vendor/three/three.module.min.js'
import {taoyuanFourteen} from './taoyuan-fourteen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會十四會所').catch(()=>{});
const {s:hall}=taoyuanFourteen(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.30,.10,[4.5,11.7,1.7],26,33.0,'中壢新城七層共用大樓；會所在地面左側56號。'],
 ['entry',.06,.02,[0.15,2.7,8.1],13.6,7.3,'2026白底紅字、雙藍鐵捲門、56號藍白門牌與右銀門。'],
 ['sign',.02,.02,[0,4.73,7.95],13.5,3.4,'桃園市召會十四會所，左紅圓章，灰白淺雨遮及支撐。'],
 ['ramp',-.28,.30,[-.2,1.3,9.0],13.7,5.2,'2024及2026折返無障礙坡道與不銹鋼欄；實際坡度尺寸仍推估。'],
 ['door',.20,.03,[4.3,1.85,8.2],4.6,4.8,'右側獨立銀門、56號牌、信箱與五級灰階。'],
 ['garage',-.60,.15,[-7.7,2.0,3.9],11.0,8.0,'左邊共享下行車道及綠色金屬入口，不是56號專屬車庫。'],
 ['neighbors',.27,.10,[8.65,3.0,7.5],15.9,9.3,'右側共用內縮通道、獨立階梯及tokuyo鄰店，均非會所。'],
 ['upper',-.38,.30,[4.2,20,0],23,11.5,'平屋頂無可辨會所文字，僅重建可見外觀。'],
 ['windows',.01,.02,[1.5,8.4,7.5],16,8.8,'上層銀欄、綠遮棚、白米磚及灰黑樓層帶；2樓紅窗簾。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("ty14-community-garage").visible=i===5;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
