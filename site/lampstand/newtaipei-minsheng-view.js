import * as T from '../vendor/three/three.module.min.js'
import {newTaipeiMinsheng} from './newtaipei-one.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newTaipeiMinsheng(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[["outside",0.3,0.23,[0,6.4,0.4],24,22,"民生路二段228號2樓，3樓總執事室；雙面紅白招牌、逐字橫牌、雙紅色屋頂。"],["entry",0.02,0.025,[0.0,1.9,6.95],18,8.5,"228號門牌、左側綠白藍商舖、右側空白金屬框與玻璃門；會所樓梯動線待核。"],["sign-north",-1.03,0.03,[0.65,6.26,7.18],4.2,6.5,"2025年5月主道路街景：耶穌是主。逐字橫牌新北市召會民生聚會所。"],["sign-south",1.04,0.03,[0.65,6.26,7.18],4.2,6.5,"2019年1月完整神愛世人，2025年5月226巷可見同一側牌紅字部分，未臆測其他文字。"],["side",1.16,0.1,[6.3,5.3,1.5],16,15,"226巷側面可見鐵窗籠、綠色棚與外機；背面無直接街景仍待核。"],["roof",0.3,1.07,[0,10.3,-0.3],22,25,"航照紅色雙屋頂、灰色中道與小圓形構件；前側深灰及綠色棚，尺寸與用途待核。"],["context",0.35,0.29,[0,5.5,3.6],30,25,"民生路與226巷交界、街邊人行道及鄰棟僅供方向參考。"]];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ntm-context').visible=[6].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
