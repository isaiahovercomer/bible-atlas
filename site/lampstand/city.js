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
function tree(x,z,k){block(x,0,z,.36,3*k,.36,'#674f37');for(let i=0;i<4;i++)block(x+rand()*2-1,2*k+rand()*k,z+rand()*2-1,1.9*k,1.85*k,1.9*k,['#38634c','#517b50','#628450','#326153'][i],leaf,rand()*6)}
const fx=document.body.dataset.city==='fx',wall=fx?'#ba8677':'#ece4cc',iron='#26343c';
function facade(x,z,w,d,n,col,bays){
 block(x,0,z,w,n*3.5,d,col);
 for(let i=0;i<n;i++){
  let y=i*3.5;
  for(let k of [-1,1]){
   let front=z+k*d/2;
   for(let j=0;j<bays;j++){
    let width=(w-2)/bays,X=x+(j-(bays-1)/2)*width;
    block(X,y+.7,front,width*.78,2.12,.22,rand()<.11?'#dbbc88':glass);
    block(X,y+.7,front+.13*k,.09,2.12,.09,cream);
    block(X,y+2.23,front+.13*k,width*.78,.08,.09,cream);
    block(X,y+2.86,front+.23*k,width*.83,.11,.58,fx?trim:cream)
   }
   for(let j=-d/2+2;j<d/2-1;j+=3.3){
    block(x+k*w/2,y+.9,z+j, .25,1.9,1.85,glass);
    block(x+k*(w/2+.2),y+2.85,z+j,.55,.12,2,trim)
   }
   block(x,y+3.25,front,w+.4,.2,.62,fx?'#d1a08c':cream)
  }
 }
 block(x,n*3.5,z,w+.55,.3,d+.55,cream);
 block(x,n*3.5+.3,z,w-.25,.05,d-.25,'#797d79');
 for(let k of [-1,1]){
 block(x,n*3.5,z+k*d/2,w,.92,.25,col);block(x+k*w/2,n*3.5,z,.25,.92,d,col)
 }
 block(x+w*.21,n*3.5,z-d*.24,w*.36,3.7,d*.35,col);
 for(let i=0;i<3;i++)block(x-w*.3+i*2,n*3.5+.35,z,1.5,1.1,2.3,'#bfc6bf')
}
block(0,-2,0,660,2,660,'#879285');
block(0,.01,0,148,.09,138,'#bab5a6');
block(0,.12,31,192,.06,17,'#535863');
block(-23,.12,-20,7,.06,91,'#58606a');
for(let i=-35;i<=35;i+=5)block(i,.19,31,3,.02,.14,'#fff1c1');
for(let i=0;i<10;i++)block(-23,.2,24+i*1.5,5,.01,.6,'#efeee3');
for(let k of [-1,1])for(let i=0;i<6;i++){
 const y=5+rand()*12;
 block(k*39,0,14-i*12,21,y,11.7,'#bbb6a9');block(k*39,y,14-i*12,21.2,.4,12,'#868782');
 for(let z=1;z<y-2;z+=3)block(k*39,z,20-i*12,17,1.6,.2,'#616e75')
}
for(let i=0;i<32;i++)tree(rand()*112-56,-36-rand()*17,1+rand()*1.5);
for(let i=-6;i<=6;i++){if(Math.abs(i)>1)tree(i*6,21,1.04);tree(i*7,43,1.4)}
function lettering(word,x,y,z,w,h,ink,vertical=false,reverse=false){
 const a=document.createElement('canvas');a.width=vertical?256:1536;a.height=vertical?1344:256;
 const p=a.getContext('2d');p.textBaseline='middle';p.textAlign='center';p.fillStyle=ink;p.shadowColor='#382518';p.shadowBlur=4;p.shadowOffsetY=6;
 p.font='bold '+(vertical?201:Math.min(214,1400/word.length))+'px "Noto Serif CJK TC",serif';
 [...word].forEach((ch,i)=>p.fillText(ch,vertical?128:(i+.5)*1536/word.length,vertical?(i+.5)*336:128));
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));label.position.set(x,y,z);if(reverse)label.rotation.y=Math.PI;s.add(label)
}
if(fx){
 const letteringMaps=await Promise.all(['kai0.png','kai1.png'].map(url=>new T.TextureLoader().loadAsync(url)));
 facade(0,-8,33,15,11,wall,9);
 for(let k of [-1,1]){
 block(k*14,0,-8,5.8,42,16.8,wall);
 for(let i=0;i<10;i++)block(k*12.35,2+3.5*i,.45,.58,1.65,.19,glass);
 block(0,38.5,-8+k*7.4,22.3,1.2,.42,'#e5dcd1');
 block(0,39.5,-8+k*7.35,14.8,5.25,.28,'#f6f2ec');
 for(let i=-7;i<=7;i++)block(i,39.5,-8+k*7.5,.037,5.25,.05,'#cfc6bb');
 for(let i=-7;i<=7;i+=2)block(i,38.6,-8+k*7.12,.09,6.2,.09,iron);
 block(0,44.75,-8+k*7.35,15,.1,.44,iron);
 const map=letteringMaps[k>0?0:1];map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const letters=new T.Mesh(new T.PlaneGeometry(14.4,3.6),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
 letters.position.set(0,42.1,-8+k*7.59);if(k<0)letters.rotation.y=Math.PI;s.add(letters)
 }
}else{
 const tile='#f6f3ee',brown='#956867';
 block(-2,0,-2,16,24,22,tile);
 block(-2,24,-2,16,.45,22,cream);
 for(let k of [-1,1])for(let i=0;i<6;i++)for(let j=-10;j<9;j+=4)block(-2+k*8.03,1+3.72*i,j,.12,1.9,1.8,glass);
 for(let i=0;i<4;i++){
 const y=6.2+4.1*i;
 block(-6.25,y,9.1,5.5,4.1,.22,brown);
 block(-6.25,y+1.1,9.26,5.5,1.95,.12,'#51616c');
 block(-6.25,y+2.35,9.34,5.5,.07,.1,iron);
 block(-.35,y+1,9.1,4.6,2.55,.24,'#53616b');
 block(-.35,y+1,9.27,.12,2.55,.1,tile);
 block(-.35,y+.24,10.32,5.6,.22,2.64,tile);
 block(-.35,y+.4,11.94,3.9,1.36,.2,tile);
 for(let k of [-1,1]){
 block(-.35+k*2.75,y+.42,10.25,.18,1.33,1.95,tile);
 block(-.35+k*2.36,y+.4,11.59,1.13,1.36,.19,tile,cube,k*.72)
 }
 }
 for(let i=0;i<=5;i++)block(-9+i*1.1,5.8,9.52,.2,16.6,.82,tile);
 block(-3,4.7,10.65,15,1.25,3.7,tile);
 for(let i=0;i<24;i++){
 block(rand()*14-9,24.35,rand()*3+5,1.15,.7+rand()*.85,1.25,'#355337',leaf);
 block(-10+i*.56,5.9,12,.52,.25+rand()*.25,.4,'#738549',leaf)
 }
 block(5.25,0,9,5.45,33,6,tile);
 block(5.25,0,12.51,3.39,33,1.04,tile);
 for(let k of [-1,1])block(5.25+k*2.2,0,12.48,1.46,33,.13,tile,cube,k*.785);
 lettering('耶穌是主',5.25,27.7,13.1,1.85,9,'#b27333',true);
 block(-2.5,.2,9.21,9,3.3,.3,'#fff2c9');
 for(let i=0;i<4;i++)block(-6.3+i*2.5,.22,9.44,1.18,2.95,.08,i<2?'#c5935a':'#445463');
 for(let i=0;i<3;i++)block(-5.7+i*3,3.27,9.56,1.2,.12,.08,'#fffce1');
 block(-2.5,.2,9.85,9,.36,1,'#eed6a9');
 for(let i of [-6.1,-2.5,-.7,1.1])block(i,1,10,1.8,.055,.08,iron);
 block(-1.6,.4,10.13,.075,2.54,.12,iron);
 const pane=new T.Mesh(new T.PlaneGeometry(9,2.85),new T.MeshBasicMaterial({color:0xffe9b7,opacity:.35,transparent:true}));pane.position.set(-2.5,1.67,9.89);s.add(pane);
 for(let i=0;i<6;i++)block(-7+i*1.8,.2,9.95,.105,3.3,.15,iron);
 block(-2.5,2.95,9.92,9,.085,.16,iron);
 block(-2.5,3.5,9.84,9.5,1.12,.35,'#423932');
 lettering('臺北市召會第三聚會所',-2.5,4.05,10.06,9,1.01,'#ffcb6c');
 for(let i=0;i<4;i++)block(-8.45,.18+i*.18,11.9-i*.72,2.45,.2,.8,cream);
 facade(-17.8,-3,12,23,11,'#879196',4);facade(15,-5,12,20,10,'#c6c4bc',5);
 for(let i=0;i<8;i++)block(-15,1+i*4,8.8,5.8,2.9,.55,'#57636a')
}
if(fx){
 for(let k of [-1,1])facade(11*k,10,13,19,6,k===1?'#985f50':'#c99880',4);
 for(let k of [-1,1]){
 block(k*3.8,0,18,1.25,6,1.2,'#534944');block(k*3.8,2,18,1.28,3,1.22,cream);
 for(let j=0;j<14;j++)block(k*3.8,.13*j,18,1.3,.04,1.27,'#82766c');
 }
 for(let i=-15;i<=15;i++){
 let x=i*.212,h=3.75-.07*x*x;
 block(x,.2,18,.06,h,.1,iron);block(x,h+.2,18,.22,.13,.15,iron);
 block(x,5.2-.037*x*x,18,.225,1.55,.6,cream)
 }
 for(let y of [.3,1,2.9])block(0,y,18,6.6,.09,.15,iron)
 for(let k of [-1,1])block(k*3.83,4.65,18,1.25,1.55,.65,'#ab303b')
}
if(fx){
const cv=document.createElement('canvas');cv.width=1024;cv.height=180;
const ctx=cv.getContext('2d');ctx.fillStyle=fx?'#a92c34':'#644533';ctx.textAlign='center';ctx.font='bold 106px serif';ctx.fillText(fx?'台 中 市 召 會':'台北市召會　三會所',512,106);ctx.font='32px serif';ctx.fillText(fx?'THE CHURCH IN TAICHUNG':'THE CHURCH IN TAIPEI',512,157);
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
const sign=new T.Mesh(new T.PlaneGeometry(fx?5.8:12,fx?1.1:1.6),new T.MeshBasicMaterial({map:tex,transparent:true}));sign.position.set(fx?0:1,fx?5.83:6.4,fx?18.36:13.41);s.add(sign);
}
const mats=[];
for(const {color,g,ms} of groups.values()){
 const mat=new T.MeshStandardMaterial({color,roughness:.74,flatShading:true});
 if(color==='#dbbc88'||color===glass)mats.push(mat);
 const inst=new T.InstancedMesh(g,mat,ms.length);ms.forEach((a,i)=>inst.setMatrixAt(i,a));inst.castShadow=inst.receiveShadow=true;s.add(inst)
}
let focus=0,yaw=fx?-.51:-.12,pitch=fx?.37:.05,zoom=fx?1:.64,gate=false,night=false;
function draw(){
 const d=zoom*Math.max(115,82/c.aspect),p=d*Math.cos(pitch);
 c.position.set(p*Math.sin(yaw),17+d*Math.sin(pitch),p*Math.cos(yaw));c.lookAt(0,17,0);if(gate){const D=Math.max(20,18/c.aspect)*zoom;c.position.set(D*Math.sin(yaw),3.5+D*Math.sin(pitch),15+D*Math.cos(yaw));c.lookAt(0,4,15)}
 if(!fx&&!gate&&!focus){c.position.set(p*Math.sin(yaw),16+d*Math.sin(pitch),p*Math.cos(yaw)+9);c.lookAt(0,16,9)}
 if(!fx&&gate){const D=Math.max(14,11/c.aspect)*zoom;c.position.set(-2.5+D*Math.sin(yaw),3+D*Math.sin(pitch),10+D*Math.cos(yaw));c.lookAt(-2.5,3,10)}
 if(focus){const D=Math.max(29,33/c.aspect)*zoom;c.position.set(D*Math.sin(yaw),40+D*Math.sin(pitch),D*Math.cos(yaw)-8);c.lookAt(0,40,-8)}
 s.background=new T.Color(night?'#203653':'#b3ced6');s.fog=new T.Fog(s.background,d+12,d+102);
 r.render(s,c)
}
window.onresize=()=>{c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);draw()};window.onresize();
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(i===3){night=!night;sky.intensity=night?.62:1.8;sun.intensity=night?.6:2.7;mats.forEach(m=>m.emissive.set(night?(m.color.getHexString()==='dbbc88'?'#ffc469':'#563b24'):0));b.textContent=night?'日景':'暮色'}
 else if(i>3){gate=false;focus=i;yaw=i===4?-.04:Math.PI-.04;pitch=.12;zoom=1}
 else {focus=0;gate=i===1;[yaw,pitch,zoom]=[fx?[-.51,.37,1]:[-.14,.035,.64],[0,.03,1],[0,1.565,1.18]][i]}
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
