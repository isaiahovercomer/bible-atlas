import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiXinyi} from './newtaipei-xinyi.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiXinyi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.25,.15,[0,14.5,1.2],30,40,'官方信義會所4樓，九層信義經貿共享建物，屋頂無會所招牌。'],
['entry',.08,.03,[0,2.1,7.85],16,7,'160號、左側拱頂門、三片灰捲門、舊綠雨遮和地面停車前庭。'],
['sign',.02,.005,[0,10.6,7.75],14.3,6.1,'淡米黃底暗紅紫書法「新北市召會 信義聚會所」與淡綠圓徽。'],
['cage',-.19,.05,[0,12.35,7.85],15,8,'四樓橫牌之上整幅金屬窗籠和深色棚，未標示其他戶別。'],
['upper',.18,.13,[0,21,7.2],16,19,'紅褐小磚、四組窗格、外推鐵欄與最上層長窗。'],
['context',-.44,.12,[2.0,10.2,5.0],26,29,'160號左棟、右方獨立紅磚建物；非會所招牌未重畫。'],
['roof',.32,1.08,[0,27,0],22,22,'航照綠灰斑駁屋面，精確屋頂分界及設備歸屬待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nx-neighbor-context').visible=[5].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
