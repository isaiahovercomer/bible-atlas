import {controls} from './controls20.js';
import * as T from '../vendor/three/three.module.min.js';
import {build} from './models18.js?v=132';
import {atlas} from './atlas18.js?v=126';
const id=document.body.dataset.city||new URLSearchParams(location.search).get('id'),info=atlas[id],tall=id==='xj',r=new T.WebGLRenderer({antialias:true}),s=new T.Scene(),c=new T.PerspectiveCamera(38,1,.1,950),el=r.domElement;
if(info?.noLocation){location.replace("./hall-"+id+".html");await new Promise(()=>{})}
document.body.prepend(el);r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const {s:hall,mats}=await build(id);s.add(hall);
const size=new T.Box3().setFromObject(hall),center=size.getCenter(new T.Vector3()),extent=size.getSize(new T.Vector3());
const newAnglesSafe={"keelung":1,"luodong":1,"miaoli":1,"pingtung":1,"donggang":1,"magong":1,"kinmen":1};const closeUp=({
 keelung:[3,12,8,-.21,14],luodong:[-4,6.5,7,-.12,15],pingtung:[-7.5,11.3,6.5,-.785,8],kinmen:[0,8.2,6.6,-.09,11],
 magong:[-1.15,9.2,7,.23,14],miaoli:[-3.9,6.1,9,-1.24,6],donggang:[-4,2.7,6.9,0,12],yuying:[6.1,3.55,10.55,-.342,18],shizheng:[0,5,14,.35,16]})[id]
if(info){
 document.title=info.title+' · 建築示意';document.querySelector('h1').textContent=info.title;
 document.querySelector('header b').textContent=info.address;
 document.querySelector('small').textContent=(info.foot?'建築輪廓 © OpenStreetMap contributors · OpenFreeMap':'參考 Esri World Imagery 區域空拍，量體未經實測')+' ｜ 樓層、立面及周邊為示意，不代表整棟均屬會所。';
 document.querySelector("small").textContent=info.note; if(id==='fulin')document.querySelector('small').textContent='僅作草地與樹蔭的概念示意，建築及位置待核，不開放打卡。';
 document.querySelectorAll('footer button')[1].textContent=closeUp?(id in newAnglesSafe?'立面近看':'入口近看'):'平視';
 hall.position.x=-center.x;hall.position.z=-center.z
}
const day=new T.DirectionalLight(0xffedd4,2.65),sky=new T.HemisphereLight(0xe8f6ff,0xd5b895,1.85);
day.position.set(-72,145,80);day.castShadow=true;day.shadow.mapSize.set(2048,2048);Object.assign(day.shadow.camera,{left:-90,right:90,top:105,bottom:-95,far:360});day.shadow.normalBias=.04;s.add(day,sky);
function box(x,y,z,w,h,d,color){const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));o.position.set(x,y+h/2,z);o.receiveShadow=true;o.castShadow=true;s.add(o)}
box(0,-2,0,880,2,880,tall?'#adb4b3':'#7e966e');box(0,-.15,0,54,.18,40,'#c0b9aa');
if(!info){box(0,0,26,500,.08,13,'#48525b');for(let i=-16;i<=16;i++)box(i*7,.09,26,3,.02,.17,'#ffeead');
}if(!info)for(let i=-6;i<=6;i++){
 if(Math.abs(i)>1||tall)box(i*22,0,-49,21,12+Math.cos(i*7)*8,21,'#c1bbaf');
 if(!tall||Math.abs(i)>2)for(let j=0;j<3;j++){
 const x=7*i,z=j===0?17:-21-j*5,sz=j?4:2;
 if(!j&&Math.abs(i)<2)continue;
 box(x,0,z,.38,sz*1.8,.38,'#6c5138');const o=new T.Mesh(new T.IcosahedronGeometry(sz,1),new T.MeshStandardMaterial({flatShading:true,color:j===1?'#546f43':'#395b46'}));o.position.set(x,sz*1.9,z);o.castShadow=true;s.add(o)
 }}
const street=['fengjia','meide','qingshui','taiping','dajia','sanguang'].includes(id);const newAngles={pingtung:-.55,keelung:-.21,luodong:-.18,magong:.32,miaoli:-.6,kinmen:-.16,donggang:-.16};const initialYaw=id in newAngles?newAngles[id]:id==="yuying"?-.38:id==="shizheng"?.46:street?-.23:id==='jungong'?-.055:id==='wufeng'?-.07:id==='dongshi'?-.96:id==='zhongxing'?.59:id==='dadu'?.21:-.55;const initialPitch=id in newAngles ? .12 :["yuying","shizheng","xingjin","lequn","jinping"].includes(id)?.14:street?.12:['jungong','wufeng','fengyuan','shalu'].includes(id)?.105:.44;let yaw=initialYaw,pitch=tall?.24:initialPitch,zoom=1,night=false,gate=false;
const military=id==='jungong'
let detail=0
function draw(){
 const d=military&&!gate&&pitch<1.4?Math.max(66,36/c.aspect):info?zoom*Math.max(extent.length()*1.86,extent.length()*1.84/c.aspect,46):zoom*(gate?Math.max(19,19/c.aspect):Math.max(tall?236:89,(tall?92:96)/c.aspect)),v=d*Math.cos(pitch),x=gate&&tall?4:0,y=info?center.y:gate?3.5:tall?45:9,z=info?0:gate?(tall?14:8):0;
 c.position.set(x+v*Math.sin(yaw),y+d*Math.sin(pitch),z+v*Math.cos(yaw));c.lookAt(x,y,z);
 if(gate&&closeUp){
  const [px,py,pz,,width]=closeUp,dist=Math.max(22,width*1.62/c.aspect)
  const target=new T.Vector3(px-center.x,py,pz-center.z)
  c.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(target)
  c.lookAt(target)
 }
 if(detail){
  const vertical=detail===4,X=(vertical?-4.96:2.38)-center.x,Y=vertical?20.15:22.96,Z=10-center.z
  const range=vertical?Math.max(25,8/c.aspect):Math.max(11,15/c.aspect)
  c.position.set(X+range*Math.sin(yaw)*Math.cos(pitch),Y+range*Math.sin(pitch),Z+range*Math.cos(yaw)*Math.cos(pitch))
  c.lookAt(X,Y,Z)
 }
 s.background=new T.Color(night?'#233954':'#b2d3e0');s.fog=new T.Fog(s.background,d+18,d+115);nav.render()
}
const nav=controls(el,c,r,s,draw,(dx,dy)=>{yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,.02,1.565);draw()});
document.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>{if(i!==3)nav.reset();
 if(i===3){night=!night;sky.intensity=night?.65:1.85;day.intensity=night?.7:2.65;b.textContent=night?'日景':'暮色';mats.forEach(m=>m.emissive.set(night?'#563c22':0))}
 else if(military&&i>=4){detail=i;gate=false;yaw=0;pitch=0}
 else{detail=0;gate=i===1;[yaw,pitch,zoom]=[[initialYaw,tall?.24:initialPitch,1],[closeUp?.[3]??0,0,1],[0,1.56,tall?.77:1]][i]}
 if(military)document.querySelectorAll('footer button').forEach((btn,j)=>{if(j>=4)btn.setAttribute('aria-pressed',String(j===detail))})
 draw()
});

if(info)document.body.classList.add('ready');nav.resize();
if(closeUp&&new URLSearchParams(location.search).get('view')==='entry')document.querySelectorAll('footer button')[1].click()
if(military){
 const v=new URLSearchParams(location.search).get('view')
 if(v==='sign'||v==='roof')document.querySelectorAll('footer button')[v==='sign'?4:5].click()
}
