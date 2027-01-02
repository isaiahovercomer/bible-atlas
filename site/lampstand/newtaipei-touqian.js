import * as T from '../vendor/three/three.module.min.js';
// New Taipei 58 Touqian; verified east entry at Post frontage, shared Yisen 19F.
export function newtaipeiTouqian(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const R=s,W=34,D=27,F=D/2,H=78.5,gran='#bfc4c3',gray='#656c6e',beam='#777e7f',metal58='#a4a6a0',blueglass='#4e6570';
s.userData={sharedHost:true,publicFrontageVerified:true,hallFloor:2,registeredFloors:19,registeredBasements:4,roofHeightMeters:78.5,unitVerified:false,publicEntranceVerified:true,entranceStreet:'福美街',roofSurveyed:false,roofSatelliteVerified:false,footprintSurveyed:false,streetDate:'2025-04 / 2026-03 official photo'};
const P=group('nt58-shared-yisen-host',R);P.userData.isHall=false;
let tex;
function granite(n,x,y,z,w,h,d,p=P){let o=box(n,x,y,z,w,h,d,gran,p);if(typeof document!=='undefined'){if(!tex){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#bbc0bf';g.fillRect(0,0,256,256);for(let k=0;k<24000;k++){let a=(k*43+Math.floor(k/13)*7)%256,b=(k*91+Math.floor(k/31)*3)%256;g.fillStyle=['#929b99','#dce0dd','#a9b0ad','#c8cfcb'][(k*17)%4];g.fillRect(a,b,(k%3)+1,1)}g.fillStyle='#88918e';g.fillRect(0,126,256,1);g.fillRect(127,0,1,256);let t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(1.4,1.4);tex=new T.MeshStandardMaterial({map:t,roughness:.89})}o.material=tex}return o}
box('nt58-upper-dark-recessed-mass',0,5.5,0,W-.8,H-5.5,D-.7,'#676f70',P);
box('nt58-ground-recessed-host',0,0,0,W-1.8,5.5,D-2.25,'#7b8582',P);
const E=group('nt58-east-fumei-front',R);E.position.z=F;
const V=group('nt58-west-siyuan-front',R);V.position.z=-F;V.rotation.y=Math.PI;
function panes(n,p,x,y,w,h,div,c=blueglass){let g=group(n,p);for(let j=0;j<div;j++){let a=x-w/2+(j+.5)*w/div;box('nt58-dark-metal-window-frame',a,y,-.05,w/div-.03,h,.09,'#3b4649',g);box('nt58-glass-panel',a,y+.09,.003,w/div-.19,h-.17,.025,j%3===0?'#71909b':j%3===1?c:'#48575c',g)}return g}
function grille(p,x,y,z,w,h,c='#555e5f'){let g=group('nt58-metal-railing',p);for(let j=0;j<=Math.ceil(w/.34);j++)box('nt58-railing-bars',x-w/2+Math.min(j*.34,w),y,z,.036,h,.047,c,g);box('nt58-railing-top',x,y+h-.045,z,w,.045,.065,c,g)}
const columns=[-16.1,-7.1,-1.5,1.5,7.1,16.1];
function elevation(p,face){
 for(let x of columns)granite('nt58-silver-gray-vertical-fin',x,0,.38,.78,H,.92,p);
 for(let lev=2;lev<=19;lev++){const y=lev===2?5.5:lev===3?10.05:lev===4?14.15:18.15+(lev-5)*4.02;
  for(let i=0;i<5;i++){let xa=columns[i],xb=columns[i+1],w=xb-xa-.90,x=(xa+xb)/2;
   if(i===2){box('nt58-dark-central-opening',x,y+.34,.01,w,2.85,.075,'#393f40',p);box('nt58-recessed-central-slab',x,y,.30,w,.35,.85,beam,p);if(lev>4)grille(p,x,y+.34,.57,w,.64);continue;}
   box('nt58-horizontal-deep-slab',x,y,.27,w+.14,.45,1.02,lev<=4?'#858e8e':beam,p);
   if(lev===2||lev===4){granite('nt58-wide-podium-gray-spandrel',x,y+.26,.44,w+.05,.64,.72,p);panes('nt58-deep-upper-podium-window',p,x,y+1.02,w-.17,2.16,Math.max(3,Math.round(w/1.2)),'#46565a');grille(p,x,y+.98,.42,w-.2,.65)}
   else{panes('nt58-dark-blue-recessed-window',p,x,y+.63,w-.25,2.60,Math.max(3,Math.round(w/1.25)));if((i+lev+(face==='west'?1:0))%3===0||lev>=5){let bw=w*(i===0||i===4?.43:.88);let bx=i===0?x+w*.24:i===4?x-w*.24:x;box('nt58-dark-balcony-face',bx,y+.53,.42,bw,.78,.52,'#767d7e',p);grille(p,bx,y+1.25,.72,bw,.41)}}
  }
 }
}
elevation(E,'east');elevation(V,'west');
const Roof=group('nt58-roof-unverified-plan',R);Roof.userData.isHall=false;box('nt58-gray-roof-approximation',0,H-.18,0,W-.5,.18,D-.5,'#8b9493',Roof);
for(let x of [-W/2+.13,W/2-.13])box('nt58-roof-side-edging',x,H-.55,0,.24,.55,D-.3,'#a5aeac',Roof);
function doors(p,n,x,w,y=0,h=3.30){let q=group(n,p);q.userData.isHall=false;panes('nt58-gold-dark-metal-glazing',q,x,y,w,h,Math.max(3,Math.round(w/.96)),'#405458');for(let j=0;j<=Math.ceil(w/1.2);j++)box('nt58-bronze-metal-mullion',x-w/2+Math.min(j*1.2,w),y,.15,.057,h,.055,'#998b70',q);for(let dx of [-.32,.32])box('nt58-handle',x+dx,y+1.12,.20,.045,.61,.075,'#c7bda5',q);return q}
function signtext(n,t,x,y,z,w,h,ink,p=R,font='Microsoft JhengHei, Arial, sans-serif'){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(96,Math.ceil(w*1000));cv.height=Math.max(64,Math.ceil(h*1000));let g=cv.getContext('2d');let size=cv.height*.83;g.font='bold '+size+'px '+font;size*=Math.min(1,cv.width*.96/g.measureText(t).width);g.font='bold '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.fillText(t,cv.width/2,cv.height*.54);let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}const o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function postBoard(p,x,w,n,title){let q=group(n,p);q.userData.isHall=false;box('nt58-post-gray-frame',x,3.68,.66,w,1.13,.15,'#797f7d',q);box('nt58-post-white-field',x-w*.32,3.79,.76,w*.34,.91,.065,'#eef0e8',q);box('nt58-post-green-field',x+w*.17,3.79,.76,w*.64,.91,.065,'#5ba15a',q);if(title==='郵局'){signtext('nt58-post-characters','郵局',x-w*.27,4.25,.80,w*.19,.43,'#54865a',q);signtext('nt58-post-english','POST',x-.07*w,4.25,.805,w*.16,.43,'#f0f2e9',q)}else signtext('nt58-self-post-characters','自助郵局',x+.02*w,4.25,.805,w*.69,.42,'#f5f2e8',q);
 for(let [dx,c] of [[0.38,'#e8f1e7'],[0.42,'#285a99'],[0.455,'#dc655c']]){let stripe=box('nt58-post-diagonal-brand-stripe',x+w*dx,3.79,.808,.09,.91,.014,c,q);stripe.rotation.z=-.43}let em=new T.Mesh(new T.TorusGeometry(.28,.027,8,40),mat('#5b6a86'));em.position.set(x-w*.447,4.25,.81);q.add(em);signtext('nt58-post-abstract-emblem','郵',x-w*.447,4.25,.83,.49,.49,'#ab5a5a',q);return q}
// East-side post office and self-service, not hall. One narrow door and a brown white plaque documented at left under post board.
const Postal=group('nt58-post-office-402',E);Postal.userData.isHall=false;
granite('nt58-post-recess-left-stone',-13.3,0,.08,2.70,3.58,.40,Postal);granite('nt58-post-right-stone-jamb',-7.10,0,.12,.57,3.54,.44,Postal);
doors(Postal,'nt58-public-post-glass-door',-10.18,4.65,0,3.22);postBoard(Postal,-10.72,9.0,'nt58-post-402-green-white-sign','郵局');
box('nt58-post-dark-soffit',-10.6,3.32,.48,9.0,.31,.96,'#333c3d',Postal);
const Hall=group('nt58-verified-hall-entry',E);Hall.userData.isHall=true;
box('nt58-hall-narrow-door',-13.1,.03,.31,.94,2.30,.12,'#85634d',Hall);
for(let j=0;j<4;j++){let x=-13.50+j*.245;box('nt58-brushed-silver-door-strip',x,.075,.393,.105,2.15,.026,j%2?'#a9a9a0':'#b5b6af',Hall);for(let k=0;k<2;k++)box('nt58-brown-door-inlay',x,.72+k*.86,.409,.11,.26,.025,'#9d654e',Hall)}box('nt58-silver-hall-door-handle',-12.76,.99,.43,.045,.43,.065,'#c6c8c2',Hall);box('nt58-doorbell-intercom',-12.43,1.35,.34,.16,.29,.08,'#3d4140',Hall);
const Sign=group('nt58-brown-white-hall-sign',Hall);box('nt58-hall-sign-brown-plate',-13.1,2.57,.337,1.20,.78,.08,'#594034',Sign);
signtext('nt58-hall-sign-name','新北市召會',-13.20,3.15,.383,.94,.24,'#f8f3e8',Sign);signtext('nt58-hall-sign-number','58會所',-13.38,2.88,.385,.54,.22,'#f8f3e8',Sign);signtext('nt58-hall-english-1','THE CHURCH IN',-12.80,2.93,.386,.48,.10,'#f8f3e8',Sign);signtext('nt58-hall-english-2','NEW TAIPEI CITY',-12.80,2.80,.386,.48,.10,'#f8f3e8',Sign);signtext('nt58-hall-english-3','HALL NO.58',-12.80,2.67,.386,.45,.10,'#f8f3e8',Sign);
const Self=group('nt58-independent-post-self-service',E);Self.userData.isHall=false;doors(Self,'nt58-self-service-glass-door',-4.25,4.5,0,3.22);postBoard(Self,-4.25,5.4,'nt58-self-post-sign','自助郵局');box('nt58-self-post-soffit',-4.25,3.32,.48,5.4,.27,.8,'#3e4544',Self);
const Garage=group('nt58-independent-community-garage',E);Garage.userData.isHall=false;box('nt58-garage-dark-opening',4.77,.08,-.13,5.80,3.03,.18,'#303636',Garage);box('nt58-garage-shadow-ceiling',4.77,2.98,.14,5.9,.42,.64,'#505857',Garage);let ramp=box('nt58-gray-garage-threshold',4.77,-.17,.03,5.82,.19,3.6,'#999e9b',Garage);ramp.rotation.x=-.044;box('nt58-garage-separated-side-pedestrian',8.12,0,.07,1.05,2.84,.12,'#555e5d',Garage);
doors(E,'nt58-north-east-public-access',12.24,6.4,0,3.17);
const WestDoor=doors(V,'nt58-west-community-door',-1.1,7.15,0,3.8);box('nt58-west-gray-canopy',-1.10,3.72,.48,7.50,.37,1.0,'#5f6869',WestDoor);
doors(V,'nt58-west-storefront-other',-11.0,6.6,0,3.71);
const IM=doors(V,'nt58-west-imei-commercial',9.8,10.1,0,3.61);box('nt58-imei-pink-store-sign',9.8,3.55,.58,10.1,1.1,.14,'#ae6388',IM);letters('nt58-imei-chinese','義美食品',7.5,4.08,.66,4.65,.56,'#fae7f2',IM);letters('nt58-imei-english','I-Mei Foods',12.5,4.08,.66,4.4,.47,'#fae7f2',IM);
const Piazza=group('nt58-public-paving-context',R);Piazza.userData.isHall=false;
for(let sgn of [1,-1]){const z=sgn*(F+2.7);box('nt58-stone-sidewalk',0,-.16,z,W,.15,5.5,'#bec3bf',Piazza);
 for(let i=0;i<22;i++)for(let j=0;j<3;j++)box('nt58-checker-paving',-16+i*1.52,-.011,z-1.5+j*1.48,1.46,.016,1.4,(i+j)%2?'#9aa3a1':'#d6dad5',Piazza);
 for(let x of [-5.0,6.0]){let q=new T.Mesh(new T.CircleGeometry(.96,48),mat('#d8ddd7'));q.rotation.x=-Math.PI/2;q.position.set(x,.028,z+.20);Piazza.add(q);let q2=new T.Mesh(new T.CircleGeometry(.29,36),mat('#858f8d'));q2.rotation.x=-Math.PI/2;q2.position.set(x,.033,z+.20);Piazza.add(q2)}
}
const Trees=group('nt58-street-trees',R);Trees.userData.isHall=false;if(context){for(let [x,z] of [[-9,F+2.7],[11,F+2.5],[-11,-F-2.5],[7,-F-2.5]]){box('nt58-raised-garden-border',x,.01,z,3.8,.20,1.85,'#7d8681',Trees);box('nt58-shrub-bed',x,.18,z,3.3,.41,1.46,'#6b876a',Trees);rod('nt58-public-tree-trunk',[x,0,z],[x+.16,3.7,z],.17,'#716a57',Trees);let q=new T.Mesh(new T.IcosahedronGeometry(1.68,1),mat('#688669'));q.scale.set(1.18,.88,1.04);q.position.set(x+.2,4.45,z);Trees.add(q)}
 let q=group('nt58-west-community-totem',Trees);box('nt58-vertical-dark-tower-totem',-4,0,-F-2.2,1.05,4.9,.28,'#3d4140',q);let g=letters('nt58-totem-name','駅森',-4,3.30,-F-2.36,.60,1.55,'#d6d6c9',q,true);g.rotation.y=Math.PI;
}Trees.visible=false;
const Neigh=group('nt58-neighbor-context',R);Neigh.userData.isHall=false;if(context){box('nt58-separate-adjacent-south-tower',-24.3,0,-.1,11.5,72.8,23,'#afb7b4',Neigh);box('nt58-separate-adjacent-north-tower',24.3,0,-.5,11.5,74.5,22,'#b5bcb9',Neigh)}Neigh.visible=false;
return {s}}