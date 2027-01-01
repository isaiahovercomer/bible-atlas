import * as T from '../vendor/three/three.module.min.js'
import {newTaipeiKing} from './newtaipei-one.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newTaipeiKing(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside",0.3,0.2,[0,15,0],55,50,"232號4樓之1，9層住商混合大樓，不是整層或整棟會所。"],["entry",0.08,0.025,[8.3,2.15,18],13,7.5,"公開國王大廈入口藍牌與公共廊道；4樓之1實際室內入口待核。"],["circle",0.3,0.03,[14.1,8.2,17.8],16,12,"大廈南端三個青灰圓窗與側面圓窗；為大廈外觀，非會所專用。"],["upper",0.15,0.1,[0,23,15.3],48,28,"2025年5月可見米灰牆、鐵窗籠、綠棚、空調外機與九層樓身。"],["commercial",-0.12,0.025,[-1.5,5.0,17.8],31,13,"地面商舖與不同樓層商業招牌、國王大廈公用入口；未見會所專屬外牆牌。"],["roof",0.36,1.08,[0,24,0],55,58,"公開航照白灰色屋面與深灰後區；面積與高度為外觀估計，屋頂無已核實會所文字。"],["context",0.28,0.35,[0,14,6],65,54,"主幹道側公共人行道與周邊建物僅為相對位置示意。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ntk-context').visible=[6].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
