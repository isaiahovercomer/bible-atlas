import * as T from '../vendor/three/three.module.min.js'
import {taoyuanFour} from './taoyuan-four.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
if(document.fonts)await document.fonts.load('bold 32px "BTM Kai"','佳鎮廣場桃園市召會四會所都來家早午餐').catch(()=>{});
const {s:hall}=taoyuanFour(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
 ['outside',-.52,.13,[0,20.5,0],43,51.5,'佳鎮廣場13層共享大樓，僅3F公開地址，其他樓層非會所。'],
 ['entry',.04,.03,[9.9,2.75,5.2],9.9,6.5,'20號附近橘色早餐店，是大樓商家；會所專門入口未證實。'],
 ['level',.04,.025,[.9,8.5,8.6],34.5,10.2,'官方聚會地址3樓；藍色窗帶是外觀參考，不標示整層會所。'],
 ['corner',-1.04,.12,[0,12.05,2],35,30,'2026轉角粉灰石材、菱形飾板、藍窗帶與紅磚住宅塔。'],
 ['arcade',-.18,.03,[0,3.4,8.5],27,9.0,'粉灰騎樓柱、酒紅框線、條紋天花；沿街店面不是會所。'],
 ['upper',-.43,.10,[0,26.0,2],28,33,'13層住宅量體，白窗框與側面拱窗，屋頂經文字未證實。'],
 ['context',.62,.11,[4,18.0,0],49,46,'旁邊較低建物僅作街景脈絡，不視為會所。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;hall.getObjectByName('ty4-neighbor-context').visible=i===6;yaw=views[i][1];pitch=views[i][2];nav.reset();document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===(requested));select(Math.max(0,initial));nav.resize()
