import * as T from '../vendor/three/three.module.min.js'
import {daya} from './daya-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,560),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);sun.castShadow=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.075;sun.shadow.bias=-.0003;
const {s:hall}=daya(true);s.add(hall,sun,sky,fill)
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.43,.03,[-.15,7.35,.2],16.5,21.0,'2025年11月中山北路171號：米灰磁磚、四層街屋、轉角塔樓與紅白直招。'],
['entry',-.12,.015,[.6,2.25,4.4],14.2,7.6,'騎樓兩方向實景：轉角經文橫幅、灰鐵捲門、窗格及171號門牌。'],
['south-sign',-1.17,.025,[3.72,8.25,5.45],5.1,13.1,'朝南面：白底日曬褪色橘金台中市召會，橘紅底白色大雅會所。'],
['north-sign',1.28,.025,[3.72,8.25,5.45],5.1,13.1,'朝北面：白底紅字台中市召會，紅底白色大雅會所。'],
['alley',-1.25,.025,[-4.0,3.7,-.9],14.0,12.0,'2022年5月169巷側面四片窗簾玻璃窗、灰鐵捲門通風格、長陽臺及側向經文。'],
['roof',-.35,.12,[-1.0,11.4,1.2],12.0,9.2,'轉角塔樓高出平頂，拱形鐵格窗、米灰小磚與分層灰白帶；屋頂背側未攝入處僅估計。'],
['context',.34,.07,[1.0,6.9,.4],20.5,18.5,'171號招牌及主要立面；北鄰街屋與店面僅為背景，不推定會所獨占樓層。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.1,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()})
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('dy-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()