import * as T from '../vendor/three/three.module.min.js';
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=new T.Scene(),c=new T.PerspectiveCamera(38,1,.2,800),el=r.domElement;
document.body.prepend(el);r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const sun=new T.DirectionalLight(0xffe0b2,2.7),sky=new T.HemisphereLight(0xe3f5ff,0xd6bfaf,1.8);
sun.position.set(-80,110,65);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-95,right:95,top:95,bottom:-95,far:350});sun.shadow.normalBias=.09;s.add(sun,sky);
let seed=183;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cube=new T.BoxGeometry(),leaf=new T.IcosahedronGeometry(1,1),pyr=new T.ConeGeometry(.707,1,4).rotateY(Math.PI/4),groups=new Map(),obj=new T.Object3D();
function block(x,y,z,w,h,d,color,g=cube,rot=0){
 const k=color+g.id;if(!groups.has(k))groups.set(k,{g,color,ms:[]});
 obj.position.set(x,y+h/2,z);obj.scale.set(w,h,d);obj.rotation.set(0,rot,0);obj.updateMatrix();groups.get(k).ms.push(obj.matrix.clone())
}
const stone='#d8c6a9',cream='#f4e9cf',trim='#96775f',glass='#315368',dark='#273d47',copper='#81ada2';
block(0,-3,0,890,3,890,'#768775');block(0,0,9,62,.26,130,'#bfb7a5');
for(let x of [-36,35]){block(x,.02,0,10,.06,275,'#505a5f');for(let z=-130;z<130;z+=7)block(x,.09,z,.14,.01,3,'#fff2bc')}
block(0,.03,77,220,.08,9,'#505a5f');
for(let i=0;i<38;i++)block(-27,.29,-40+i*2.85,5,.02,.1,'#fffbe9');
for(let i=0;i<16;i++){
 const z=-36+i*5.2;
 block(-27,4,z,6,.17,5.1,'#344953');block(-29.5,.2,z,.17,3.8,.17,cream)
}
block(0,.3,0,45,34,84,stone);
for(let i=0;i<9;i++){
 const y=1+i*3.7;
 for(let sign of [-1,1]){
  block(22.55*sign,y,0,.25,2.7,83,glass);
  block(22.8*sign,y+2.7,0,1.3,.38,84,cream);
  for(let j=-40;j<=40;j+=4){
   block(22.9*sign,y,j,.85,3.7,.52,stone);
   block(22.7*sign,y,j+1.8,.2,2.7,.11,trim);
   if(rand()<.17)block(22.72*sign,y+.28,j+.9,.1,2,.95,'#dbbc88')
  }
  block(0,y,42.1*sign,43,2.7,.25,glass);block(0,y+2.7,42.5*sign,45,.38,1.25,cream);
  for(let j=-20;j<=20;j+=4)block(j,y,42.45*sign,.6,3.7,.84,stone)
 }
}
for(let x of [-18,18]){
 for(let z of [-32,21]){
  block(x,0,z,10,36,17,cream);block(x,36,z,11,.5,18,trim);block(x,36.5,z,11.5,3,18.5,copper,pyr);
  for(let i=0;i<9;i++){
   for(let j=-1;j<=1;j++)block(x+Math.sign(x)*5.03,1+i*3.8,z+4*j,.2,2.3,2.55,glass);
   for(let j of [-2,2])block(x+j,1+i*3.8,z+Math.sign(z)*8.55,2.4,2.3,.2,glass)
  }
 }
 block(x,34,-4,8,1,36,trim);block(x,35,-4,8,1,36,copper)
}
for(let [z,len] of [[-9,40],[23,22]]){
 block(0,34.3,z,19,1,len,'#407987');
 for(let i=-9;i<=9;i+=1.5)block(i,35.32,z,.12,.12,len,'#aacecc');
 for(let i=-len/2;i<=len/2;i+=2)block(0,35.32,z+i,19,.12,.12,'#aacecc')
}
for(let x of [-11,11])for(let z=-32;z<=34;z+=6)block(x,34.4,z,1.8,1.1,2.6,cream);
for(let z of [-40,40])block(0,34,z,31,1.5,2,cream);
block(0,.3,43,25,6,2,glass);block(0,5.8,46,29,.7,10,trim);block(0,6.5,46,29,.28,10,cream);
for(let x=-12;x<=12;x+=4){block(x,.3,49,.65,5.5,.65,cream);block(x,.3,44.1,.16,5.5,.18,stone)}
for(let i=0;i<5;i++)block(0,.27+i*.13,52-i,25,.14,1,cream);
function tree(x,z,k){block(x,0,z,.36,3*k,.36,'#674f37');for(let i=0;i<4;i++)block(x+rand()*2-1,2*k+rand()*k,z+rand()*2-1,1.9*k,1.85*k,1.9*k,['#38634c','#517b50','#628450','#326153'][i],leaf,rand()*6)}
for(let i=0;i<200;i++)tree(rand()*190-95,-52-rand()*63,1+rand()*2);
for(let i=0;i<15;i++){tree(28,-39+i*7,1.15);if(i<9)tree(-24+i*6,67,1.1)}
for(let x of [-60,60])for(let i=-4;i<=4;i++){
 let h=5+rand()*10,z=i*16;
 block(x,0,z,26,h,14,'#c0b5a6');block(x,h,z,27,.5,15,i%2?'#9f6550':'#778286');tree(Math.sign(x)*44,z,1.3)
}
for(let i=0;i<23;i++){
 let x=rand()*47-23,z=i%2?57:62;
 if(Math.abs(x)<6)continue;
 block(x,.3,z,1.85,.83,4.2,['#dfe2db','#557084','#404755'][i%3]);block(x,1.13,z,1.65,.66,2.5,glass)
}
for(let x of [-99,99])for(let i=-8;i<=8;i++){let z=i*14;block(x,0,z,32,4+rand()*11,13,'#ada695');tree(Math.sign(x)*80,z,1.7)}
const mats=[];
for(const {color,g,ms} of groups.values()){
 const mat=new T.MeshStandardMaterial({color,roughness:.74,flatShading:true});
 if(color==='#dbbc88'||color===glass)mats.push(mat);
 const inst=new T.InstancedMesh(g,mat,ms.length);ms.forEach((a,i)=>inst.setMatrixAt(i,a));inst.castShadow=inst.receiveShadow=true;s.add(inst)
}
let yaw=-.94,pitch=.54,zoom=1.16,night=false;
function draw(){
 const d=zoom*Math.max(154,127/c.aspect),p=d*Math.cos(pitch);
 c.position.set(p*Math.sin(yaw),17+d*Math.sin(pitch),p*Math.cos(yaw));c.lookAt(0,17,0);
 s.background=new T.Color(night?'#203653':'#b3ced6');s.fog=new T.Fog(s.background,d+12,d+102);
 r.render(s,c)
}
window.onresize=()=>{c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);draw()};window.onresize();
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(i===3){night=!night;sky.intensity=night?.62:1.8;sun.intensity=night?.6:2.7;mats.forEach(m=>m.emissive.set(night?(m.color.getHexString()==='dbbc88'?'#ffc469':'#563b24'):0));b.textContent=night?'日景':'暮色'}
 else [yaw,pitch,zoom]=[[-.94,.54,1.16],[-.45,.07,.8],[0,1.565,1.08]][i];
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
