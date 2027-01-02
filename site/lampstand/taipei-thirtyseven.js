import * as T from '../vendor/three/three.module.min.js';
// Taipei 37 Beitou Fuxing 48, 2025 multi-angle streetview, stepped wing, red vertical and paired name.
export function taipeiThirtyseven(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=19,D=18,F=D/2,H=14.8,cream37='#c9bba0',brick37='#b2a48a',dark37='#887b6b',band37='#d9d0ba',metal37='#a8aba8',glass37='#728d9c',red37='#8f3938',black37='#333231';
s.userData={documentedHallAddress:'復興一路48號',legalFloorsVerified:false,visibleRightLevels:4,upperTowerLevelsEstimated:true,publicFrontageVerified:true,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-03',garageVerified:false};
const R=group('t37-site');R.position.z=context?0:-1.5;R.position.x=context?0:0;
function clad(n,x,y,z,w,h,d,p,c=brick37){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let k='t37'+w+'_'+h+'_'+d+c;if(!tiles.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#a49a88';g.fillRect(0,0,256,256);let color=c===cream37?['#d4c9b4','#cfc4ae','#c3b6a2','#d8cdb9']:['#bcaf9a','#a89c85','#b6a892','#98917f'];for(let j=0;j<32;j++)for(let i=-1;i<16;i++){g.fillStyle=color[(i+j*3+40)%4];g.fillRect(i*16+(j%2)*8+.45,j*8+.47,15.15,7.06)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,Math.max(w,d)/3.2),Math.max(1,h/2.7));tiles.set(k,new T.MeshStandardMaterial({map:tx,roughness:.86}));}o.material=tiles.get(k)}return o}
function pane(n,x,y,z,w,h,p,c=glass37,cols=1){let q=group(n,p);box('t37-window-recess',x,y,z-.035,w+.13,h+.12,.12,'#555957',q);box('t37-silver-frame-window',x,y+.045,z+.04,w,h,.065,metal37,q);box('t37-blue-gray-glazing',x,y+.11,z+.080,w-.14,h-.15,.042,c,q);for(let i=0;i<=cols;i++)box('t37-window-mullion',x-w/2+i*w/cols,y+.06,z+.117,.054,h-.03,.05,'#a7aca9',q);return q}
function silverRail(n,x,y,z,w,p,depth=0){let g=group(n,p);for(let i=0;i<=Math.ceil(w/1.35);i++)box('t37-steel-post',x-w/2+i*w/Math.ceil(w/1.35),y,z,.038,1.01,.045,metal37,g);for(let a of [.12,.33,.56,.79,1.03])box('t37-steel-horizontal-bar',x,y+a,z,w,.033,.042,metal37,g);return g}
function ac(x,y,z,p){let a=group('t37-ac-unit',p);box('t37-ac-case',x,y,z,.70,.54,.37,'#ccccc3',a);let f=new T.Mesh(new T.TorusGeometry(.155,.024,8,20),mat('#808780'));f.position.set(x-.12,y+.27,z+.19);a.add(f);return a}
const P=group('t37-multilevel-building',R);P.userData.isHall=true;
clad('t37-right-wing-main',4.3,1.18,-.35,10.1,H-1.18,D-0.7,P);
clad('t37-north-wing-main',-5.35,1.18,-.50,7.5,17.85-1.18,D-1,P,cream37);
clad('t37-middle-setback',-.85,1.18,-2.25,4.25,H-1.18,D-4.5,P,brick37);
box('t37-charcoal-stone-plinth',0,0.14,-.10,W,1.04,D+.2,'#777b77',P);
for(let y of [4.3,7.78,11.22,14.18])box('t37-front-pale-horizontal-band',4.25,y,F+.03,10.0,.65,.33,band37,P);
for(let y of [1.62,5.0,8.43,11.94])pane('t37-narrow-front-wing-window',.30,y,F+.10,1.22,1.85,P,'#536b75',1);
for(let x of [.84,8.84])clad('t37-front-tall-brick-pier',x,1.20,F+.10,.54,H-1.18,.41,P);
const tower=group('t37-corner-glass-tower',P);tower.position.set(-5.8,0,F+.24);
clad('t37-window-stair-tower-core',0,0,0,4.35,16.8,3.3,tower,cream37);
box('t37-window-tower-gray-base',0,0,1.65,4.35,1.09,.28,'#777d7a',tower);
const middle=group('t37-glass-tower-center',tower);for(let i=0;i<15;i++){let y=1.13+i*1.0;if(i%3===0)pane('t37-silver-tower-wide-window',0,y,1.72,2.10,.83,middle,i%2?'#8ba6b3':'#66889e');else pane('t37-silver-tower-narrow-window',0,y,1.72,2.10,.61,middle,i%2?'#a2b4b8':'#6b8799')}
for(let [x,angle] of [[-1.48,-.59],[1.48,.59]]){let g=group('t37-beveled-side-glass',tower);g.position.set(x,0,1.52);g.rotation.y=angle;for(let i=0;i<15;i++)pane('t37-tower-small-side-window',0,1.14+i*1.0,0,.90,i%3===0?.78:.57,g,i%2?'#8da8b6':'#6d8997')}
box('t37-thick-window-tower-cap',0,16.10,.39,4.63,.57,3.9,band37,tower);clad('t37-tall-tower-extended-top',-.05,16.65,-.2,3.97,2.15,3.18,tower,cream37);box('t37-tower-roof',-.05,18.78,-.2,4.15,.16,3.33,'#767b7b',tower);
const north=group('t37-north-facing-side',P);north.rotation.y=-Math.PI/2;north.position.x=-9.1;for(let i=0;i<4;i++){let y=1.62+i*3.55;clad('t37-north-dark-recess',-1.6,y+.05,.12,6.3,2.44,.17,north,dark37);pane('t37-north-ac-window',2.4,y+.48,.08,2.49,1.60,north,'#7e969d',2);box('t37-north-ac-window-slab',2.4,y+.10,.42,2.85,.16,.83,band37,north);for(let j=0;j<3;j++)ac(1.63+j*.75,y+.26,.58,north);box('t37-north-side-horizontal-band',-1.3,y+2.30,.12,11.7,.15,.30,band37,north)}
const south=group('t37-south-side',P);south.rotation.y=Math.PI/2;south.position.x=9.39;
for(let i=0;i<3;i++){let y=4.16+i*3.46;let g=group('t37-south-open-balcony',south);box('t37-balcony-deep-dark-recess',.80,y+.4,.025,7.42,2.12,.12,'#6d6458',g);pane('t37-balcony-rear-glazing',.8,y+.43,.13,6.05,1.84,g,'#61737a',4);box('t37-projected-balcony-floor',.8,y-.03,.79,7.75,.48,1.71,band37,g);clad('t37-balcony-brick-parapet',.8,y+.42,1.48,7.72,.68,.24,g,cream37);silverRail('t37-balcony-silver-railing',.8,y+.97,1.52,7.48,g);for(let xx of [-3.1,4.7]){clad('t37-balcony-side-wall',xx,y+.4,.80,.37,2.19,1.66,g,cream37);box('t37-balcony-wide-white-eave',.8,y+2.58,.83,8.2,.43,1.61,band37,g)}for(let xx of [-5.07,6.72])pane('t37-south-narrow-side-window',xx,y+.39,.08,1.3,1.80,south,'#8a9fa7',1)}
pane('t37-side-terrace-glass-double-door',.81,1.34,.085,5.0,2.60,south,'#596b65',2);
const signWall=group('t37-scripture-side-wall',R);signWall.rotation.y=Math.PI/2;signWall.position.set(-2.77,0,F+.4);
clad('t37-scripture-beige-narrow-pier',0,1.14,0,3.65,15.28,.42,signWall,cream37);
box('t37-vertical-sign-cap',0,15.80,.15,3.77,.29,.58,band37,signWall);
letters('t37-red-scripture','耶穌是主',0,10.06,.245,1.12,6.30,red37,signWall,true);
box('t37-sign-over-door-dark-canopy',0,4.16,.48,3.57,.15,.85,'#676f70',signWall);
letters('t37-black-city-title','台北市召會',.32,2.88,.26,.39,1.60,black37,signWall,true);
letters('t37-black-hall-title','第三十七聚會所',-.31,2.62,.26,.30,1.64,black37,signWall,true);
const entry=group('t37-main-entry',R);
pane('t37-recessed-left-double-door',-1.32,1.24,F-1.30,2.2,2.62,entry,'#465955',2);pane('t37-recessed-right-door',2.31,1.24,F-1.30,1.80,2.54,entry,'#465955',1);
for(let x of [-1.61,-1.02,2.48])box('t37-door-handle',x,2.02,F-1.12,.043,.63,.06,'#9c9e90',entry);
box('t37-dark-canopy',-1.35,4.0,F+.05,5.32,.30,2.78,'#606a6a',entry);for(let j=0;j<8;j++)box('t37-canopy-dark-ribs',-3.80+j*.70,3.96,F+.03,.07,.12,2.8,'#414947',entry);
const stair=group('t37-wide-steps',R);for(let i=0;i<7;i++){let w=8.45-i*.47,d=.41;box('t37-granite-stair-tread',-.1,0,F+3.32-i*d,w,.16*(i+1),d+.05,'#92938d',stair);box('t37-dark-stair-nosing',-.1,.16*(i+1)-.035,F+3.53-i*d,w,.045,.045,'#4d5552',stair)}
box('t37-entrance-landing',-.1,0,F-.25,6.9,1.14,3.35,'#9b9c94',R);
const gate=group('t37-left-silver-gate',R);gate.userData.garageVerified=false;
for(let x of [-12.1,-9.9]){box('t37-silver-gate-panel',x,0,F+1.17,2.15,1.80,.08,'#afb8b6',gate);for(let i=0;i<9;i++)box('t37-gate-dark-slot',x-1.04+i*.24,1.10,F+1.22,.13,.56,.015,'#62706b',gate);for(let i=0;i<4;i++)box('t37-gate-lower-slot',x,.10+i*.13,F+1.225,2.0,.064,.015,'#68736d',gate);box('t37-gate-handle',x+(x<-11?.86:-.86),.70,F+1.26,.06,.42,.06,'#737e79',gate)}
const terrace=group('t37-right-terrace',R);clad('t37-right-elevated-tile-wall',7.65,.03,F+1.75,6.7,1.08,4.25,terrace,cream37);box('t37-terrace-pale-floor',7.65,1.09,F+1.75,6.7,.10,4.25,'#a7a69a',terrace);silverRail('t37-front-terrace-railing',7.65,1.18,F+3.82,6.7,terrace);
const ed37=group('t37-side-terrace-railing',terrace);ed37.rotation.y=Math.PI/2;ed37.position.x=10.98;silverRail('t37-side-silver-rail',-F-1.75,1.18,0,4.24,ed37);
clad('t37-lower-garden-wall',9.15,0,F+4.70,9.2,.63,1.35,R,cream37);if(context)for(let i=0;i<24;i++){let m=new T.Mesh(new T.IcosahedronGeometry(.52,1),mat(i%5?'#829f4e':'#6b9142'));m.position.set(4.85+i*.36,.93,F+4.70);m.scale.set(1,.76,.86);R.add(m)}
if(context){for(let j=0;j<10;j++){let m=new T.Mesh(new T.IcosahedronGeometry(.33,1),mat(j%2?'#d27386':'#ba536c'));m.position.set(7.6+Math.sin(j*2)*.69,1.61+j*.055,F+2.3+Math.cos(j)*.57);R.add(m)}let C=group('t37-street-context',R);C.userData.isHall=false;box('t37-paved-forecourt',0,-.05,F+3.1,28,.10,7.4,'#aaa9a0',C);box('t37-narrow-slope-street',0,-.11,F+8.1,33,.10,4.6,'#737c7d',C);box('t37-separate-neighbor-shed',-14.5,0,F-.75,5.2,2.5,3.0,'#9b9b92',C);box('t37-separate-neighbor-roof',-14.5,2.48,F-.75,5.5,.15,3.4,'#b7b8ae',C)}else group('t37-street-context',R).userData.isHall=false;
box('t37-right-wing-roof',4.3,H,-.35,10.1,.15,D-.7,'#bcb7a8',P);for(let z of [-8.65,8.35])box('t37-roof-pale-parapet',4.3,H,z,10.1,.65,.18,band37,P);
box('t37-north-wing-roof',-5.35,17.85,-.50,7.5,.15,D-1,'#bab6a7',P);clad('t37-rooftop-setback-core',-5.2,17.83,-2.4,3.8,1.64,4.2,P,cream37);box('t37-roof-mast',-5.5,19.4,F+1.0,.075,1.35,.075,'#a4aca9',P);
return {s}}
