import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiDaan} from './newtaipei-daan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiDaan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.47,.18,[0,16,0],36,43,'大安路502號4樓之2，10層大福大貴共享商辦，備內街側入口。'],
['entry',-1.57,.04,[-11.0,2.8,2.0],14.0,9,'備內街側真實共同門廳：大福大貴、502、三階扶手、石柱球燈及盆栽。'],
['sign',.04,.015,[-3.6,10.7,10.8],14.8,5.4,'新北市召會／樹林區會所4F，左白底褪色耶穌是主。'],
['fade',.02,.01,[-6.90,10.75,10.84],7.2,3.3,'2019年1月舊街景完整字樣耶穌是主，2025年10月前兩字明顯褪色。'],
['shops',.14,.045,[0,2.9,10.55],24,10,'大安路一樓店面獨立，502共用入口在備內街側，不將店面標為會所。'],
['upper',.18,.11,[0,19.1,8.95],24,32,'白灰小磚、連續長窗帶與右側白垂直帶，其他戶別未核。'],
['roof',.32,1.03,[0,29.8,0],29,29,'航照寬闊灰綠平屋頂及轉角，設備及精確分界待核。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nd-neighbor-context').visible=[4].includes(i);document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
