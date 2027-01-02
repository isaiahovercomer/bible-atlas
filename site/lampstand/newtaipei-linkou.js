import * as T from '../vendor/three/three.module.min.js';
// New Taipei 47 Linkou Liyuan 77, four visible levels and tower, 2025 multi-angle and 2016 west evidence.
export function newtaipeiLinkou(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=16.5,D=22,F=D/2,brick47='#b7a184',light47='#c9b99e',gray47='#a5a09a',rail47='#59615c',green47='#8cb9b1',red47='#ac4138',gold47='#e6bf58';
s.userData={documentedHallAddress:'麗園路77號',legalFloorsVerified:false,visibleMainLevels:4,towerHeightEstimated:true,publicFrontageVerified:true,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-12',lowerEntranceDepthVerified:false};
const R=group('nt47-site');R.position.z=context?0:-2;
function b47(n,x,y,z,w,h,d,p,c=brick47){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let k='nt47'+w+'_'+h+'_'+d+c;if(!tiles.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#a99c87';g.fillRect(0,0,256,256);let cols=['#b9a082','#c2ac90','#cfbda1','#af987d','#cab69b','#a8947a'];for(let j=0;j<32;j++)for(let i=-1;i<16;i++){g.fillStyle=cols[((i+40)*13+j*7+(i*j)%9)%6];g.fillRect(i*16+(j%2)*8+.38,j*8+.4,15.3,7.2)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(.5,Math.max(w,d)/3.1),Math.max(.5,h/2.1));tiles.set(k,new T.MeshStandardMaterial({map:tx,roughness:.88}));}o.material=tiles.get(k)}return o}
function pane47(n,x,y,z,w,h,p,c='#658f8d',rows=1,cols=1){let q=group(n,p);box('nt47-dark-window-frame',x,y,z,w+.12,h+.12,.14,'#384944',q);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)box('nt47-glass-pane',x-w/2+(i+.5)*w/cols,y+.06+j*h/rows,z+.082,w/cols-.05,h/rows-.05,.046,c,q);return q}
function rail(n,x,y,z,w,p,c=rail47,ht=1,ornate=false){let q=group(n,p);let N=Math.ceil(w/(ornate?.38:.25));for(let i=0;i<=N;i++){let xx=x-w/2+i*w/N;box('nt47-rail-upright',xx,y,z,.036,ht,.04,c,q);if(ornate&&i<N){let o=new T.Mesh(new T.TorusGeometry(.12,.015,6,12),mat(c));o.position.set(xx+.19,y+ht*.68,z);q.add(o)}}for(let yy of [0,ht-.04])box('nt47-rail-edge',x,y+yy,z,w,.046,.06,c,q);return q}
function shutter(n,x,y,z,w,h,p){let q=group(n,p);box('nt47-cream-shutter-body',x,y,z,w,h,.11,'#cac2ad',q);for(let i=0;i<h/.095;i++)box('nt47-shutter-slat',x,y+i*.095,z+.061,w,.018,.021,'#b4ad9c',q);return q}
function raised(n,t,x,y,z,w,h,ink,p,vert=false){letters(n+'-dark-shadow',t,x+.035,y-.035,z-.018,w,h,'#332e29',p,vert);return letters(n,t,x,y,z,w,h,ink,p,vert)}
const P=group('nt47-hall-building',R);P.userData.isHall=true;if(context)box('nt47-model-ground',0,-.10,.8,21.7,.09,34.8,'#b8b2a2',R);
b47('nt47-raised-base',0,.08,-1.25,W,1.83,19.5,P);
b47('nt47-main-floor-core',0,1.92,-.53,W,3.38,D-1.06,P);
b47('nt47-second-floor-core',0,5.30,-.35,W,3.93,D-.70,P);
b47('nt47-third-floor-core',0,9.23,-.35,W,3.24,D-.25,P);
b47('nt47-upper-recessed-core',.95,12.47,-1.52,14.60,3.05,D-5.06,P);
box('nt47-main-gray-projecting-band',0,4.95,0,W+.48,.44,D+.45,gray47,P);
box('nt47-second-concrete-band',0,9.23,0,W+.6,.38,D+.15,gray47,P);
box('nt47-third-concrete-band',0,12.46,0,W+.33,.34,D+.12,gray47,P);
box('nt47-main-roof-edge',.2,15.66,-.23,W+.60,.33,D+.1,gray47,P);
const tower=group('nt47-east-tower',P);
b47('nt47-tower-core',-6.22,9.61,5.60,4.05,9.05,9.8,tower);
for(let y of [13.0,16.05])box('nt47-tower-gray-bands',-6.22,y,5.60,4.30,.32,10.05,gray47,tower);
for(let y of [12.96,15.9])pane47('nt47-tower-narrow-green-window',-6.20,y,F-.42,1.24,1.65,tower,'#80a9a6',2);
box('nt47-tower-top-flat-cap',-6.2,18.60,5.6,4.25,.30,10.1,gray47,tower);
const roof=group('nt47-gabled-tower-roof',tower);
const shape=new T.Shape();shape.moveTo(-2.14,0);shape.lineTo(2.14,0);shape.lineTo(2.14,.36);shape.lineTo(0,1.0);shape.lineTo(-2.14,.36);shape.closePath();const gable=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:10.05,bevelEnabled:false}),mat('#929c8c'));gable.position.set(-6.2,18.86,.55);gable.name='nt47-gray-green-gabled-top';roof.add(gable);
box('nt47-roof-short-mast',-6.2,19.86,5.95,.06,.85,.06,'#929891',tower);
box('nt47-flat-main-roof',.98,15.87,-.20,14.85,.18,21.4,'#d4cbb5',P);
for(let z of [-10.92,10.30])box('nt47-top-gray-parapet',.96,15.96,z,14.65,.48,.22,gray47,P);
const wrap=group('nt47-glass-wrap',P);
for(let j=0;j<2;j++)for(let i=0;i<10;i++)pane47('nt47-front-turquoise-frosted-panel',-W/2+.85+i*1.65,5.43+j*1.85,F+.05,1.59,1.78,wrap,['#a0c3bb','#8eb3ad','#9fc0b9','#85aaa6'][(i+j)%4]);
const westGlass=group('nt47-west-glass-corner',wrap);westGlass.rotation.y=Math.PI/2;westGlass.position.x=W/2+.02;for(let j=0;j<2;j++)for(let i=0;i<2;i++)pane47('nt47-corner-turquoise-panel',-F+1.07+i*1.26,5.43+j*1.85,0,1.19,1.78,westGlass,green47);
rail('nt47-third-floor-front-black-rail',0,9.64,F+.05,W, P);
for(let i=0;i<7;i++)pane47('nt47-third-floor-front-tall-window',-4.2+i*1.62,9.75,F-.33,1.02,1.9,P,'#648c85',2);
const verand=group('nt47-upper-veranda',P);
box('nt47-upper-veranda-floor',1.89,12.52,F-.60,12.30,.15,2.0,'#817c71',verand);
for(let i=0;i<3;i++){let xx=-2.02+i*3.93;pane47('nt47-deep-veranda-rear-window',xx,13.10,F-2.46,3.00,1.67,verand,'#70938e',2,2);rail('nt47-upper-black-grid-railing',xx,12.72,F+.02,3.74,verand,rail47,.93)}
for(let i=0;i<4;i++)b47('nt47-upper-veranda-brick-columns',-4.09+i*4.0,12.68,F-.01,.34,3.0,.41,verand);
const west=group('nt47-park-side',P);west.rotation.y=Math.PI/2;west.position.x=W/2;
for(let i=0;i<4;i++)pane47('nt47-west-second-tall-windows',-5.85+i*1.65,5.84,.035,1.12,2.62,west,'#79a4a0',2);
for(let i=0;i<3;i++)pane47('nt47-west-third-tall-windows',-5.6+i*1.76,9.77,.035,1.16,1.87,west,'#779f9a',2);pane47('nt47-west-wide-dark-window',.3,9.77,.035,2.1,1.95,west,'#638b88',2,2);
raised('nt47-west-red-scripture','耶穌是主',-8.85,10.86,.11,.47,2.65,red47,west,true);
for(let i=0;i<4;i++)pane47('nt47-west-upper-veranda-window',-7.5+i*2.96,13.36,.025,2.0,.70,west,'#688c88');
const east47=group('nt47-east-side',P);east47.rotation.y=-Math.PI/2;east47.position.x=-W/2;
for(let i=0;i<5;i++)pane47('nt47-east-third-vertical-window',-7.9+i*2.0,9.78,.035,.86,1.86,east47,'#779d9a',2);
b47('nt47-east-upper-window-brick-wall',-8.12,12.50,-3.95,.34,3.05,13.60,P);for(let i=0;i<4;i++)pane47('nt47-east-upper-horizontal-window',-8.0+i*1.76,13.34,.035,1.4,1.00,east47,'#7fa39e',1,2);
for(let y of [13.55,16.48])pane47('nt47-east-tower-small-window',5.42,y,.035,.50,.80,east47,'#60857f');
b47('nt47-east-unbroken-scripture-pier',-8.44,12.78,9.65,.77,5.10,.75,P);raised('nt47-east-red-scripture','神愛世人',9.65,15.36,.65,.66,4.64,red47,east47,true);
for(let i=0;i<4;i++){let q=group('nt47-east-ac-unit',east47);let x=-3.3+(i%2)*.81,y=6.1+Math.floor(i/2)*.73;box('nt47-outdoor-ac-case',x,y,.28,.72,.59,.46,'#dedbd0',q);let fan=new T.Mesh(new T.TorusGeometry(.18,.035,8,22),mat('#7d827d'));fan.position.set(x,y+.295,.522);q.add(fan)}
for(let x of [-6.1,-4.4])pane47('nt47-east-low-window',x,6.45,.03,.87,1.54,east47,'#79968f',2);
const entry=group('nt47-front-entry',R);pane47('nt47-front-left-window',-5.84,2.04,F+.07,1.35,2.20,entry,'#567f73',2);
pane47('nt47-main-glass-double-door',-.7,1.96,F+.08,3.7,2.68,entry,'#729a8d',2,2);for(let x of [-1.11,-.31])box('nt47-door-handle',x,2.80,F+.20,.048,.54,.06,'#b4ac92',entry);
shutter('nt47-upper-shutter',5.0,1.94,F+.09,4.7,2.82,entry);
const wall=group('nt47-front-retaining-wall',R);
b47('nt47-wide-brick-sign-wall',-2.95,0,F+4.18,9.2,2.65,.50,wall);box('nt47-gray-wall-cap',-2.95,2.65,F+4.18,9.48,.20,.68,gray47,wall);
b47('nt47-right-low-brick-wall',3.1,0,F+4.18,3.0,1.75,.50,wall);box('nt47-low-wall-gray-cap',3.1,1.75,F+4.18,3.23,.18,.67,gray47,wall);
raised('nt47-front-gold-title','新北市召會 第47會所',-4.28,2.07,F+4.50,5.65,.66,gold47,wall);raised('nt47-front-red-scripture','耶穌愛你',-.10,2.08,F+4.51,2.30,.70,red47,wall);
const gate=group('nt47-left-pedestrian-gate',R);for(let x of [-9.35,-7.75]){b47('nt47-door-brick-pier',x,0,F+4.19,.58,2.26,.63,gate);box('nt47-pier-cap',x,2.26,F+4.19,.70,.17,.75,gray47,gate)}box('nt47-black-door-frame',-8.55,0,F+4.19,1.15,1.95,.10,'#3e3933',gate);for(let y=.18;y<1.95;y+=.27)box('nt47-gate-horizontal-bar',-8.55,y,F+4.26,1.05,.10,.07,'#242b27',gate);
box('nt47-porch-deck',-1.55,1.80,F+1.97,11.15,.13,3.8,'#a6a093',entry);rail('nt47-ornate-silver-entry-rail',3.14,1.94,F+3.91,2.91,entry,'#a8ada5',.90,true);
for(let i=0;i<7;i++)box('nt47-raised-porch-steps',-8.56,0,F+3.5-i*.40,1.15,.27*(i+1),.43,'#a5a29b',entry);
const lower=shutter('nt47-lower-shutter',5.0,.025,F+.14,4.59,1.77,entry);lower.userData.interiorVerified=false;
box('nt47-driveway-ground',5.03,-.05,F+3.4,4.58,.1,6.68,'#b6a98b',entry);for(let i=0;i<13;i++)box('nt47-driveway-tile-joint',5.03,.051,F+.4+i*.5,3.5,.013,.019,'#988c79',entry);b47('nt47-right-driveway-wall',7.43,0,F+2.3,.46,1.42,6.1,entry);rail('nt47-right-terrace-silver-rail',7.0,1.42,F+3.3,1.25,entry,'#aaa9a0',.85,true);
const rear=group('nt47-back-facade',P);rear.rotation.y=Math.PI;rear.position.z=-F;
for(let i=0;i<4;i++){pane47('nt47-rear-second-window',-5.7+i*3.1,5.62,.04,1.60,2.3,rear,'#779b94',2);pane47('nt47-rear-ground-door',-5.7+i*3.1,1.89,.04,1.5,2.7,rear,'#667f70',2)}
box('nt47-rear-second-balcony-floor',0,5.26,.9,W,.20,1.8,gray47,rear);rail('nt47-rear-silver-rail',0,5.47,1.78,W,rear,'#a3a6a2',.92);
box('nt47-rear-upper-recessed-floor',0,12.60,1.0,W,.14,2.0,gray47,rear);b47('nt47-rear-upper-low-parapet',0,12.75,1.55,W,1.02,.24,rear);const rb=group('nt47-rear-green-balcony',rear);box('nt47-rear-third-balcony-floor',0,9.45,.82,W,.24,1.64,gray47,rb);rail('nt47-rear-third-base-railing',0,9.69,1.64,W,rb,'#69726a',.9);for(let i=0;i<10;i++)pane47('nt47-rear-upper-green-screen',-W/2+.825+i*1.65,10.48,1.65,1.59,1.68,rb,'#a1c1b5');for(let i=0;i<5;i++)b47('nt47-rear-upper-brick-column',-8.05+i*4.02,12.65,.03,.32,3.0,.35,rear);
const rg=group('nt47-rear-gates',rear);for(let i=0;i<5;i++){let x=-7.5+i*3.75;b47('nt47-back-gate-brick-pier',x,0,2.55,.48,1.65,.52,rg);if(i<4)rail('nt47-back-metal-gate',x+1.88,0,2.55,3.22,rg,'#6d7770',1.52)}
box('nt47-side-gray-metal-service-enclosure',-8.77,.1,-7.27,1.18,3.85,5.83,'#929a95',P);box('nt47-gray-exhaust-duct',-8.4,5.45,-5.7,.68,2.9,.92,'#9b9f9d',P);box('nt47-gray-horizontal-duct',-8.4,5.35,-6.9,.69,.62,2.8,'#9a9d99',P);
const C=group('nt47-park-context',R);C.userData.isHall=false;if(context){box('nt47-front-sidewalk',0,-.14,F+5.75,24,.14,3.0,'#a8a69a',C);box('nt47-lane-front',0,-.20,F+9.5,32,.11,4.5,'#70797d',C);box('nt47-back-lane',0,-.18,-F-4.3,28,.12,3.8,'#797c75',C);box('nt47-separate-park-lawn',13.3,-.08,-.5,8.9,.13,25,'#8a9b6f',C);box('nt47-separate-east-lot',-14.20,-.09,-1.0,8.5,.12,26,'#978e75',C);for(let i=0;i<7;i++){let x=12.8+Math.sin(i*2)*1.4,z=-8.2+i*2.8;box('nt47-park-tree-trunk',x,.02,z,.19,2.3,.19,'#716751',C);let o=new T.Mesh(new T.IcosahedronGeometry(1.08,1),mat(i%2?'#718652':'#7d8c61'));o.position.set(x,2.75,z);C.add(o)}for(let i=0;i<8;i++){let o=new T.Mesh(new T.IcosahedronGeometry(.23,1),mat('#6c8953'));o.position.set(2.0+i*.32,2.41,F+2.9);R.add(o)}}
return {s}}
