import * as T from '../vendor/three/three.module.min.js'
import {taipeiSeventyseven} from './taipei-seventyseven.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第七十六會所號一樓').catch(()=>{});
const {s:hall}=taipeiSeventyseven(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.35,.05,[-.4,4.75,10.6],21.0,15.1,'2025四角度：灰石共用入口、銀雨遮、雙窗及共享晴園白磚樓體。'],
 ['entry',-.11,.018,[-1.70,1.84,12.0],12.5,6.3,'可查到3號共用入口、暗玻璃門、細百葉、信箱；B1專屬下行入口未拍到。'],
 ['address',-.03,.015,[-4.68,1.85,12.0],3.9,3.4,'3號共用門牌，2020、2022、2025均無可辨宗教館牌，不增造。'],
 ['riverside',-1.35,.13,[-6.8,15.9,1.5],26.5,36.5,'河堤側突出的白磚圓塔、深色曲窗及弧形陽台；共享華廈。'],
 ['garden',-.88,.055,[-6.8,1.8,5.6],16.5,6.8,'白磚矮牆、金屬欄與花台；1號鄰門分開，無確認會所車庫。'],
 ['upper',-.69,.16,[0,15.5,0],29,37,'共享晴園地上約9至10層、地下2層來源互異，非整棟會所。'],
 ['roof',-.47,1.03,[0,15.8,0],30,38,'可見屋頂無宗教牌；背面、法定樓層與尺寸未核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
