import * as T from '../vendor/three/three.module.min.js'
import {taoyuanTwelve} from './taoyuan-twelve.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','桃園市召會十二會所神愛世人耶穌是主車庫前請勿停車白楊樹糕點小舖').catch(()=>{});
const {s:hall}=taoyuanTwelve(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',.37,.10,[.35,11.0,1.5],22.8,30.5,'現代名門七層共用華廈，粉米方磚及曲窗；會所地址只在B1。'],
 ['entry',.01,.045,[3.75,1.72,6.8],10.15,5.0,'右半公開門廊，左金屬門格、中央捲門、右獨立車庫；B1內部動線待核。'],
 ['sign',.02,.015,[3.79,3.25,7.92],8.7,3.2,'2025白底紅字桃園市召會十二會所、左藍圓章。'],
 ['love',.12,.02,[.15,1.62,7.7],2.1,3.3,'左柱紅字神愛世人及紅底。'],
 ['jesus',-.79,.02,[7.05,1.62,7.65],2.4,3.45,'2024右柱內面紅字耶穌是主；前面有紅綠燈。'],
 ['garage',.03,.03,[5.95,1.43,5.18],3.4,3.3,'右側車庫前請勿停車牌；不推定是會所專用車庫。'],
 ['context',.17,.14,[0,13,1.0],37,38,'537糕點店與541號鄰棟不屬會所，樓上住宅為背景。'],
 ['upper',.52,.35,[.5,20,0],18.2,9.0,'平屋頂、粉紅磚邊與右側牆；屋頂文字未有證據。'],
 ['bays',.02,.03,[.0,12,7.8],15.5,9.2,'成對曲面凸窗、粉紅腰帶與銀欄格，綠色遮棚。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName("ty12-neighbors").visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==9)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===9){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
