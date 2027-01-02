import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiTamsui} from './newtaipei-tamsui.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiTamsui(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.16,.15,[0,17,0],76,52,'金鑽大樓共用10層廠辦，會址僅7樓，粉米灰窗格及中央藍玻璃塔。'],
['entry',.03,.02,[0,3.2,15],42,11.0,'兩側凹入公共玻璃門、四根圓柱及金框拱窗；右側設斜坡。'],
['arch',.04,.04,[0,3.9,15.5],9.0,7.2,'金字淡江科學園區／金鑽大樓、灰石條帶及金框半圓拱窗；為宿主標示。'],
['ramp',.22,.07,[11.4,2.65,16.0],15.5,7.0,'2024年右側共用入口，灰玻璃門、粉色高花槽、階梯與銀欄杆斜坡。'],
['sign',.02,.05,[0,2.15,.30],8.7,5.1,'室內木框淡綠白底紅字新北市召會／淡水區會所；照片未載拍攝日，僅獨立標牌復原。'],
['west',-.60,.10,[-9,12,2],60,32,'西側凹窗、左商業捲門與遠端銀鑽宿主分開，不把其他單位作會所。'],
['roof',.55,.79,[0,20,0],80,60,'灰色屋面、淡色女兒牆、中央玻璃塔冠，未見宗教屋頂牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt46-site').visible=i!==4;hall.getObjectByName('nt46-isolated-plaque').visible=i===4;hall.getObjectByName('nt46-context').visible=i===0||i===5||i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
