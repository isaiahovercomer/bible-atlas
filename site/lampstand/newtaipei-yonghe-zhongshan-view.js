import * as T from '../vendor/three/three.module.min.js'
import {newtaipeiYongheZhongshan} from './newtaipei-yonghe-zhongshan.js?v=1'
import {controls} from './controls20.js'
const s=new T.Scene(),c=new T.PerspectiveCamera(43,1,.1,600),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
document.body.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));
const sun=new T.DirectionalLight(0xfff0df,2.3),sky=new T.HemisphereLight(0xf1f5ff,0xc4c7c2,1.9),fill=new T.DirectionalLight(0xfff5eb,.85);
sun.position.set(-40,60,65);fill.position.set(35,45,-30);s.add(sun,sky,fill);
const {s:hall}=newtaipeiYongheZhongshan(true);s.add(hall);
const buttons=[...document.querySelectorAll('footer button')],views=[
['outside',.40,.12,[0,6.05,1.4],20.5,20.5,'北面神愛世人及會所名；一樓淡藍帶、圓徽、灰門，上方共享住宅。'],
['entry',.02,.01,[.50,1.52,6.6],12.7,5.1,'米灰洗石子牆、淡藍橫帶及圓徽、左鐵窗右灰門小階與冷氣。'],
['sign',1.36,.03,[-4.85,5.15,8.44],5.9,5.9,'北面白底紅字：神愛世人；下方新北市召會、永和區、中山會所。'],
['reverse',-1.36,.05,[-4.85,5.15,8.44],5.9,5.9,'南面街景為銀色反光板及下端綠色區域，未見文字，不臆造。'],
['upper',.30,.18,[0,7.8,5.8],13.5,13.6,'二樓銀格及綠百葉、三樓白框封窗、四樓綠鐵籠；共用樓梯帶。'],
['rear',2.96,.19,[0,6.0,-1.3],19.5,19.5,'2弄背巷同列窗籠及淺綠波紋棚；未查實後門或室內。'],
['roof',.60,.94,[0,9.0,0],22.0,20.6,'紅色屋面依航照近似，未見屋頂會所招牌。']
];
let idx=0,yaw=views[0][1],pitch=views[0][2],night=false;
function draw(){const [,,,at,w,h]=views[idx],f=Math.tan(c.fov*Math.PI/360),dist=Math.max(w/(2*f*c.aspect),h/(2*f))*1.12,target=new T.Vector3(...at);c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target);c.lookAt(target);s.background=new T.Color(night?'#23384d':'#bbd2dc');nav.render()}
const nav=controls(r.domElement,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.06,1.56);draw()});
function select(i){idx=i;yaw=views[i][1];pitch=views[i][2];nav.reset();hall.getObjectByName('nt23-neighbor-context').visible=false;document.querySelector('footer small').textContent=views[i][6];buttons.forEach((b,j)=>{if(j!==7)b.setAttribute('aria-pressed',String(i===j))});draw()}
buttons.forEach((b,i)=>b.onclick=()=>{if(i===7){night=!night;sky.intensity=night?.58:1.9;sun.intensity=night?.62:2.3;fill.intensity=night?.20:.85;b.textContent=night?'日景':'夜景';draw()}else select(i)});
const requested=new URLSearchParams(location.search).get('view');const initial=views.findIndex(v=>v[0]===requested);select(Math.max(0,initial));nav.resize()
