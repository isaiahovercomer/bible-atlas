import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiBairen} from './newtaipei-bairen.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiBairen(true);s.add(hall);
const buttons=[...document.querySelectorAll("footer button")],views=[["outside", -0.24, 0.16, [0, 7.6, 0], 20, 25, "百忍街10號：一樓會所，五可見層；8號與12號住宅鄰戶分開。"], ["entry", 0.65, 0.04, [0, 2.55, 6.1], 10.0, 6.9, "銀色花紋雙門、藍白10號牌、白磚鐵花窗及紅褐雨棚。"], ["north", -1.25, 0.02, [1.22, 3.87, 6.72], 2.4, 1.65, "北面白底紅字褪色紅箱牌、實際電話及雙經文。"], ["south", 1.25, 0.02, [1.22, 3.87, 6.72], 2.4, 1.65, "南面同一突出牌：新北市召會 三十五會所 2918-6133。"], ["balcony", -0.12, 0.06, [0, 5.49, 6.15], 10.2, 3.7, "二樓扇形金屬窗籠、右白波板；不是會所專屬陽台。"], ["roof", 0.31, 0.35, [0, 11.2, 0], 12, 15, "第三層紅欄、第四層直格及菱形欄、屋頂暗鐵皮。"], ["neighbors", 0.32, 0.09, [0, 2.35, 6.1], 20, 8, "8號與12號鄰戶門及遮棚分開，不歸入10號會所。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('br-neighbor-context').visible=i===0||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested==='sign'?'entry':requested));select(Math.max(0,initial));nav.resize()
