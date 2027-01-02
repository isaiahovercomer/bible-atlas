import * as T from '../vendor/three/three.module.min.js'
import {taipeiSixtynine} from './taipei-sixtynine.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','台北市召會第六十七會所神愛世人耶穌是主').catch(()=>{});
const {s:hall}=taipeiSixtynine(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.10,.045,[.8,5.55,6.2],17.0,15.4,'2025年2月雙向街景：一樓白紅長牌、寬捲門，二樓拱欄、三樓綠玻璃。'],
 ['entry',.015,.015,[0,1.50,8.0],13.6,4.2,'米灰寬捲門、左黑色豎格雙門用途待核，右鄰棕磚鐵門非本會所。'],
 ['sign',.03,.006,[2.0,3.46,9.1],13.5,3.8,'白底紅字台北市召會第六十九會所，三盞黑色投射燈。'],
 ['west',-.69,.05,[-3.7,2.1,7.8],7.2,6.1,'左黑色雙門、灰石柱與盆栽；確切戶界待核。'],
 ['east',.70,.09,[4.5,2.3,7.6],8.7,6.0,'右側棕磚1號鐵門為鄰居，會所寬捲門與招牌右端分開。'],
 ['upper',.12,.16,[0,8.5,1.0],16.4,20,'共享住宅：二樓拱形欄、三樓青綠鋁窗與冷氣籠、上層半圓窗欄。'],
 ['roof',.22,1.05,[0,13.0,0],17.4,19.0,'綠色屋簷和頂部圍欄；無屋頂宗教牌佐證，法定樓層與背面待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
