import * as T from '../vendor/three/three.module.min.js'
// Public street and rear photographs, 2023/2025; approximate geometry, not surveyed.
export function fuxing(context=false){
 const s=new T.Group(),mm=new Map(),tile='#c9a99d',cream='#e5d7ba',white='#e2e0d9',dark='#4d5153',glass='#647f8a',iron='#282c2d',red='#ac3b3e',metal='#aaaead',green='#779a83';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:c===metal?.25:0}));return mm.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#b29d91';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#c6a89d','#c8aba0','#c4a69b','#c9ad9f'][(i*5+j*3)%4];g.fillRect(j*16+1,i*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4}
 function material(c,w,h){if(c!==tile||!tex)return mat(c);const t=tex.clone();t.repeat.set(Math.max(1,w/2.0),Math.max(1,h/2));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.9})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function tube(n,pts,r,color,p=s){const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),24,r,6,false),mat(color));o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(340,3400/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 // Main building fronts southeast, recessed behind the street entrance. 13F/B2 per official history.
 box('fx-main-body',0,0,-3.4,28.4,43.0,21.2,tile);
 box('fx-left-stair-tower',-15.8,0,-3.4,4.1,45.0,23.0,tile);
 box('fx-right-stair-tower',15.8,0,-3.4,4.1,45.0,23.0,tile);
 const emblem=new T.Mesh(new T.CircleGeometry(1.1,32),mat('#8299a2'));emblem.position.set(15.8,39.1,-14.98);emblem.rotation.y=Math.PI;s.add(emblem);
 box('fx-roof-low-wall',0,42.85,-3.4,28.6,.76,21.5,tile);
 box('fx-front-low-recessed-level',0,0,7.2,27.8,4.45,1.2,dark);
 box('fx-front-glazed-podium',0,4.4,7.75,27.8,2.7,1.8,tile);
 for(let k=0;k<13;k++){
  const F=new T.Group();F.name='fx-floor';F.userData.level=k+1;F.position.y=k===0?0:4.45+(k-1)*3.22;s.add(F);
  if(!k)continue;
  for(let side of [-1,1]){
   const z=side===1?7.23:-14.03;
   for(let j=0;j<5;j++){
    const x=-10.7+j*5.05;const fw=side===1&&j===3?3.20:3.7;const hh=1.64;
    box('fx-window-recess',x,.57,z,fw+.32,hh+.36,.22,dark,F);
    box('fx-window',x,.76,z+side*.13,fw,hh,.12,(k+j)%4===0?'#8ba2a8':glass,F);
    for(let t=0;t<=3;t++)box('fx-window-mullion',x-fw/2+t*fw/3,.73,z+side*.22,.07,hh+.04,.10,metal,F);
    box('fx-window-sill',x,.50,z+side*.27,fw+.34,.13,.48,cream,F);
    if(side===-1&&(j+k)%3!==0){box('fx-rear-ac',x+1.25,.43,z-.49,.74,.60,.53,white,F);box('fx-rear-ac-grille',x+1.25,.56,z-.77,.52,.35,.04,dark,F)}
   }
   for(const x of [-15.8,15.8]){box('fx-stair-slit',x,.47,z+side*1.00,.88,1.86,.14,glass,F);box('fx-stair-slit-mullion',x,1.33,z+side*1.09,.83,.08,.06,metal,F)}
  }
 // The eastern and western walls are simplified; no unseen entrances invented.
  for(const x of [-17.91,17.91]){box('fx-side-narrow-window',x,.73,-4.5,.09,1.62,.88,glass,F);box('fx-side-narrow-window',x,.73,-9.5,.09,1.62,.88,glass,F)}
 }
 // Upper street entrance, long strips and projecting central blue-window bay.
 for(let row=0;row<2;row++){const y=4.62+row*1.33;box('fx-podium-glass-strip',0,y,8.72,23.7,1.06,.12,glass);for(let j=0;j<=14;j++)box('fx-podium-glass-mullion',-11.85+j*23.7/14,y,8.82,.075,1.06,.07,metal)}
 box('fx-projecting-window-bay',2.2,3.89,9.08,5.0,4.3,1.35,tile);box('fx-bay-upper-glass',2.2,6.12,9.79,4.32,1.48,.10,glass);box('fx-blue-lower-panel',2.2,4.09,9.79,4.32,1.78,.11,'#69899d');
 // Five green arched rear canopy bays, modelled independently of the railway context.
 for(let j=0;j<5;j++){const x=-11.7+j*5.85,C=new T.Group();C.name='fx-rear-canopy-bay';s.add(C);
  for(let q=0;q<10;q++){const a=Math.PI*q/10,b=Math.PI*(q+1)/10;const X=x+2.93*Math.cos((a+b)/2),Y=20.2+1.38*Math.sin((a+b)/2);const roof=box('fx-canopy-green-panel',X,Y,-15.65,1.0,.08,3.1,green,C);roof.rotation.z=Math.atan2(1.38*(Math.sin(b)-Math.sin(a)),2.93*(Math.cos(b)-Math.cos(a)))}
  for(const z of [-14.20,-17.05]){const pts=Array.from({length:13},(_,q)=>[x+2.93*Math.cos(q*Math.PI/12),20.25+1.38*Math.sin(q*Math.PI/12),z]);tube('fx-canopy-white-arch',pts,.075,white,C)}
 }
 // Raised/open lattice sign structures. Text faces outwards, front and rear are not interchangeable.
 for(const [z,word,label,turn] of [[7.15,'耶穌是主','front',0],[-13.98,'神愛世人','rear',Math.PI]]){
  const y=44.0,w=19.6,h=3.3;
  for(let j=0;j<=8;j++)rod('fx-roof-sign-grid-post',[-w/2+j*w/8,y,z],[-w/2+j*w/8,y+h,z],.055,white);
  for(let j=0;j<=3;j++)rod('fx-roof-sign-grid-rail',[-w/2,y+j*h/3,z],[w/2,y+j*h/3,z],.055,white);
  lettering('fx-'+label+'-roof-text',word,0,y+h*.53,z+(turn?-.10:.10),w*.96,h*.94,white,s,turn);
  for(let j=0;j<4;j++)box('fx-roof-sign-lamp',-8+j*5.3,y+h+.06,z,.40,.18,.27,dark);
 }
 // Recessed open gate assembly, cream curved top and masonry columns.
 const gz=18.9,gx=0,gateW=5.55;
 box('fx-driveway',0,-.11,13.6,6.9,.13,13.4,'#b5b5ad');
 const arch=new T.Group();arch.name='fx-gate-arch';arch.position.set(gx,0,gz);s.add(arch);
 for(const x of [-3.24,3.24]){
  box('fx-gate-white-pier',x,0,0,.70,4.82,.80,white,arch);
  for(let j=0;j<7;j++){box('fx-pier-dark-stone',x,.13+j*.16,.018,.78,.13,.86,dark,arch);box('fx-pier-top-stone',x,4.02+j*.12,.018,.78,.10,.86,dark,arch)}
  box('fx-gate-red-side',x*.79,4.1,.01,.64,1.15,.70,red,arch);box('fx-gate-lamp',x,3.82,.50,.24,.42,.23,dark,arch);
 }
 const sh=new T.Shape();sh.moveTo(-3.06,4.72);sh.lineTo(-3.06,5.40);sh.quadraticCurveTo(0,6.65,3.06,5.40);sh.lineTo(3.06,4.72);sh.closePath();
 const am=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.42,bevelEnabled:false}),mat(cream));am.name='fx-curved-arch-beam';am.position.z=-.20;arch.add(am);
 lettering('fx-gate-name','台中市召會',.28,5.58,.255,4.6,.77,red,arch);lettering('fx-gate-english','THE CHURCH IN TAICHUNG',.30,4.98,.255,4.55,.25,red,arch);
 const badge=new T.Mesh(new T.CircleGeometry(.36,32),mat(red));badge.position.set(-2.53,5.35,.26);arch.add(badge);
 for(const [sign,label] of [[-1,'left'],[1,'right']]){
  const G=new T.Group();G.name='fx-gate-leaf-'+label;G.position.z=-.77;arch.add(G);
  for(let j=0;j<=12;j++){const x=sign*(.035+j*gateW/24),h=3.0+.58*(1-Math.pow(Math.abs(x)/(gateW/2),2));rod('fx-iron-vertical',[x,.12,0],[x,h,0],.035,iron,G)}
  for(const y of [.15,1.08,2.0])rod('fx-iron-horizontal',[sign*.035,y,0],[sign*gateW/2,y,0],.048,iron,G);
  const pts=Array.from({length:13},(_,j)=>{const x=sign*(.03+j*gateW/24);return[x,3.0+.58*(1-(Math.abs(x)/(gateW/2))**2),0]});tube('fx-iron-top-curve',pts,.062,iron,G);
  for(let q=0;q<4;q++){const x=sign*(.37+q*.65);const swirl=Array.from({length:24},(_,j)=>{let t=j/23*Math.PI*2.2,r=.245*(1-j/30);return[x+sign*Math.cos(t)*r,1.48+Math.sin(t)*r,0.02]});tube('fx-scrollwork',swirl,.028,iron,G)}
 }
 lettering('fx-address','479',3.22,2.90,.49,.55,.24,dark,arch);
 for(const x of [-2.48,2.48])tube('fx-street-bollard',[[x-.31,0,1.9],[x-.31,.72,1.9],[x,.91,1.9],[x+.31,.72,1.9],[x+.31,0,1.9]],.047,metal,arch);
 // Independent right-hand street monument and high projecting name, separate from shops.
 const sign=new T.Group();sign.name='fx-projecting-sign';sign.position.set(4.4,0,18.55);s.add(sign);
 for(const x of [-.28,.28])rod('fx-sign-post',[x,0,0],[x,8.8,0],.11,white,sign);
 rod('fx-sign-top-support',[0,8.5,0],[0,8.5,4.1],.12,white,sign);rod('fx-sign-diagonal-support',[0,5.55,0],[0,8.48,3.8],.09,white,sign);
 box('fx-projecting-nameboard',0,8.49,2.13,.24,1.22,4.65,white,sign);
 for(const x of [-.14,.14])lettering('fx-high-name','台中市召會',x,9.10,2.05,3.60,.96,red,sign,x>0?Math.PI/2:-Math.PI/2);
 box('fx-stone-monument',0,0,.60,1.42,2.93,.72,'#414345',sign);
 lettering('fx-stone-name','台中市召會',0,2.34,.98,1.12,.40,'#e4c582',sign);
 lettering('fx-monument-name','復興大樓',0,1.73,.98,1.15,.46,'#e4c582',sign);
 if(context){const C=new T.Group();C.name='fx-context';s.add(C);box('fx-pavement',0,-.16,22.0,65,.11,5.0,'#b2b1a7',C);box('fx-road',0,-.20,32.5,70,.13,15,'#697074',C);
  // Separate, neutral context masses; NOT part of the hall model or check-in.
  box('fx-neighbor-left',-11.7,0,15.8,15.2,13.0,10.6,'#b1a8a1',C);box('fx-neighbor-right',12.25,0,15.5,12.9,12.5,11.4,'#8a8079',C);
  for(const [x,w] of [[-11.7,15.2],[12.25,12.9]])for(let i=0;i<3;i++)for(let j=0;j<4;j++)box('fx-context-window',x-w*.35+j*w*.23,3.5+i*3.0,21.18,1.5,1.45,.12,dark,C);
 }
 return{s,mats:[]}
}