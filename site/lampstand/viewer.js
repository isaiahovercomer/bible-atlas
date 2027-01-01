import * as T from '../vendor/three/three.module.min.js';
import {build} from './models.js';
import {atlas} from './atlas.js';
const id=document.body.dataset.city||new URLSearchParams(location.search).get('id'),info=atlas[id],tall=id==='xj',r=new T.WebGLRenderer({antialias:true}),s=new T.Scene(),c=new T.PerspectiveCamera(38,1,.1,950),el=r.domElement;
if(info?.noLocation){location.replace("./hall-"+id+".html");await new Promise(()=>{})}
 document.body.prepend(el);r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const {s:hall,mats}=await build(id);s.add(hall);
const size=new T.Box3().setFromObject(hall),center=size.getCenter(new T.Vector3()),extent=size.getSize(new T.Vector3());
if(info){
 document.title=info.title+' · 建築示意';document.querySelector('h1').textContent=info.title;
 document.querySelector('header b').textContent=info.address;
 document.querySelector('small').textContent=(info.foot?'建築輪廓 © OpenStreetMap contributors · OpenFreeMap':'參考 Esri World Imagery 區域空拍，量體未經實測')+' ｜ 樓層、立面及周邊為示意，不代表整棟均屬會所。';
 if(id==='fulin')document.querySelector('small').textContent='僅作草地與樹蔭的概念示意，建築及位置待核，不開放打卡。';
 document.querySelectorAll('button')[1].textContent='平視';
 hall.position.x=-center.x;hall.position.z=-center.z
}
const day=new T.DirectionalLight(0xffedd4,2.65),sky=new T.HemisphereLight(0xe8f6ff,0xd5b895,1.85);
day.position.set(-72,145,80);day.castShadow=true;day.shadow.mapSize.set(2048,2048);Object.assign(day.shadow.camera,{left:-90,right:90,top:105,bottom:-95,far:360});day.shadow.normalBias=.04;s.add(day,sky);
function box(x,y,z,w,h,d,color){const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));o.position.set(x,y+h/2,z);o.receiveShadow=true;o.castShadow=true;s.add(o)}
box(0,-2,0,880,2,880,tall?'#adb4b3':'#7e966e');box(0,-.15,0,54,.18,40,'#c0b9aa');
box(0,0,26,500,.08,13,'#48525b');for(let i=-16;i<=16;i++)box(i*7,.09,26,3,.02,.17,'#ffeead');
if(!info)for(let i=-6;i<=6;i++){
 if(Math.abs(i)>1||tall)box(i*22,0,-49,21,12+Math.cos(i*7)*8,21,'#c1bbaf');
 if(!tall||Math.abs(i)>2)for(let j=0;j<3;j++){
 const x=7*i,z=j===0?17:-21-j*5,sz=j?4:2;
 if(!j&&Math.abs(i)<2)continue;
 box(x,0,z,.38,sz*1.8,.38,'#6c5138');const o=new T.Mesh(new T.IcosahedronGeometry(sz,1),new T.MeshStandardMaterial({flatShading:true,color:j===1?'#546f43':'#395b46'}));o.position.set(x,sz*1.9,z);o.castShadow=true;s.add(o)
 }}
let yaw=-.55,pitch=tall?.24:.44,zoom=1,night=false,gate=false;
function draw(){
 const d=info?zoom*Math.max(extent.length()*1.86,extent.length()*1.6/c.aspect,46):zoom*(gate?Math.max(19,19/c.aspect):Math.max(tall?200:89,(tall?93:84)/c.aspect)),v=d*Math.cos(pitch),x=gate&&tall?4:0,y=info?center.y:gate?3.5:tall?45:9,z=info?0:gate?(tall?14:8):0;
 c.position.set(x+v*Math.sin(yaw),y+d*Math.sin(pitch),z+v*Math.cos(yaw));c.lookAt(x,y,z);
 s.background=new T.Color(night?'#233954':'#b2d3e0');s.fog=new T.Fog(s.background,d+18,d+115);r.render(s,c)
}
window.onresize=()=>{c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);draw()};window.onresize();
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(i===3){night=!night;sky.intensity=night?.65:1.85;day.intensity=night?.7:2.65;b.textContent=night?'日景':'暮色';mats.forEach(m=>m.emissive.set(night?'#563c22':0))}
 else{gate=i===1;[yaw,pitch,zoom]=[[-.55,tall?.24:.44,1],[0,0,1],[0,1.56,tall?.77:1]][i]}
 draw()
});
const pts=new Map(),span=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)||1};
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)};
el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>pts.delete(e.pointerId);
function scale(j){zoom=T.MathUtils.clamp(zoom*j,.46,1.65)}
el.onpointermove=e=>{let a=pts.get(e.pointerId);if(!a)return;
 if(pts.size===2){let before=span();pts.set(e.pointerId,e);scale(before/span())}
 else{yaw-=(e.x-a.x)*.008;pitch=T.MathUtils.clamp(pitch+(e.y-a.y)*.007,.02,1.565);pts.set(e.pointerId,e)}
 draw()
};el.onwheel=e=>{e.preventDefault();scale(Math.exp(e.deltaY*.001));draw()}
