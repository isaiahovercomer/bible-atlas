import * as T from '../vendor/three/three.module.min.js'
import {shuangshi} from './shuangshi-audit.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=shuangshi(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',-.20,.06,[0,7.7,-.7],22,18.5,'2025年12月40巷轉角：白磁磚、屋頂紅字、弧形陽臺與厚白門楣。'],
['entry',-.05,-.035,[0,1.95,1.3],13.9,6.4,'轉角雙捲門、白柱、40巷側寬捲門，公園側玻璃門。'],
['nw-sign',.45,.06,[-10,7.95,-2.7],5.2,7.7,'40巷一方向：白底紅字台中市召會、下端雙十會所。'],
['se-sign',-2.15,.04,[-10,7.95,-2.7],5.2,7.7,'40巷反方向：同一突出直招另一面。'],
['upper',.04,.08,[0,11.6,1],16.5,9.8,'頂部紅字神愛世人，轉角深棕拱框、兩層半圓磁磚陽臺。'],
['park',.82,.02,[6.1,4.26,-.98],10.8,4.9,'2024年11月38巷側及2025年12月：白色外牆門楣紅字主耶穌愛你。'],
['context',-.34,.10,[0,7.55,-1.0],27.3,20.4,'40巷、右側公園與街道、左鄰金鼎書店分開；不推定鄰戶或上層為會所使用。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('ss-neighbor-context').visible=i===6;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const initial=views.findIndex(v=>v[0]===new URLSearchParams(location.search).get('view'));select(Math.max(0,initial));nav.resize()
