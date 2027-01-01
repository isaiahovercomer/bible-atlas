import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiZhongshan} from './newtaipei-zhongshan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiZhongshan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.38,.24,[0,19.2,2.5],35.0,52.5,'中山花園十二層共用大樓，會所僅4樓之一，北端紅字牌。'],
['entry',.31,.04,[0,3.6,10.8],21.4,10.5,'地面華南銀行，深紅褐石牆與圓角玻璃拱窗，不是會所。'],
['south',1.06,.02,[-7.12,9.92,11.93],6.4,7.0,'南面淡紅字神愛世人、4F，2025年6月實景。'],
['north',-1.13,.03,[-7.45,9.92,11.93],6.4,7.0,'北面淡紅字耶穌是主，底部被樹遮住，不補寫。'],
['floor',.12,.07,[-3.2,10.6,11.5],13.8,9.3,'4F-1僅地址核實；實際單位窗界未證實，不標整層為會所。'],
['lane',1.39,.06,[7.4,3.1,1.0],26.7,11.6,'191巷公共側牆及共享拱門，未證實是會所專用入口。'],
['roof',.57,.65,[0,21.5,0],35.0,49.0,'十二層共用住宅／商辦，灰屋頂近似，沒有屋頂會所字樣佐證。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt10-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
