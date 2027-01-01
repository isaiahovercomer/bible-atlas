import * as T from '../vendor/three/three.module.min.js';
// New Taipei Datong 41/56 co-location: 2025 streetview east and south, 2023 public entry photo.
export function newtaipeiDatong(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=14.8,D=30.8,F=D/2,H=20.1,TOWER=25.8,brickTea='#a29b94',pinkstone='#947e79',glassTeal='#528a8d',frame='#465c60',gold='#d9b26e',silver='#b7b7a8',green='#84ac96',iron='#45484a';
s.userData={publicFrontageVerified:true,coLocatedHalls:[41,56],documentedHallFloors:'1–6F (2017)',visibleLevels:6,registeredFloors:null,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-02 / 2023-09 / 2017-02'};
const E=group('nt41-hall-36');E.userData.interiorVerified=false;
function wall(n,x,y,z,w,h,d,c,p=E){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let key='nt41'+c+w+'x'+h+'x'+d;if(!tiles.has(key)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===pinkstone?'#746663':'#7f7b75';g.fillRect(0,0,256,256);let nx=c===pinkstone?3:12,ny=c===pinkstone?3:23;for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++){g.fillStyle=(c===pinkstone?['#a18a83','#947e79','#9d837e']:['#a49e97','#aaa49d','#9e9991'])[(i+1+j*3)%3];g.fillRect((i+(c===pinkstone?0:(j%2)*.5))*256/nx+.65,j*256/ny+.65,256/nx-1.25,256/ny-1.25)}if(c===pinkstone){let seed=7;for(let k=0;k<25000;k++){seed=(seed*1664525+1013904223)>>>0;let x=seed%256;seed=(seed*1664525+1013904223)>>>0;let y=(seed>>>16)%256;g.fillStyle=['#796c69','#bcaaa3','#8a7b76','#c0aaa3'][k%4];g.fillRect(x,y,.8,.8)}}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,Math.max(w,d)/2.2),Math.max(1,h/2.2));tiles.set(key,new T.MeshStandardMaterial({map:tx,roughness:.87}));}o.material=tiles.get(key)}return o}
function window(n,x,y,z,w,h,p=E,cols=3,rows=1,teal=true){let q=group(n,p);box('nt41-window-reflection',x,y,z,w,h,.06,teal?glassTeal:'#8ea9a9',q);for(let i=0;i<=cols;i++)box('nt41-glass-mullion',x-w/2+i*w/cols,y,z+.044,.043,h,.035,frame,q);for(let j=0;j<=rows;j++)box('nt41-glass-transom',x,y+j*h/rows,z+.046,w,.043,.040,frame,q);return q}
wall('nt41-main-mass',0,0,0,W,H,D,brickTea);
let tower=group('nt41-turquoise-tower',E);tower.userData.approximateHeight=true;wall('nt41-tower-core',-5.27,0,F-2.35,4.2,TOWER,4.75,brickTea,tower);
window('nt41-tall-teal-curtainwall',-5.27,2.25,F+.05,4.18,TOWER-2.33,tower,5,17);wall('nt41-pink-plinth',-5.27,0,F+.05,4.26,2.24,.15,pinkstone,tower);
for(let [x,y] of [[-6.2,10.0],[-4.48,12.35],[-6.2,13.72],[-4.48,16.28],[-5.38,18.54],[-4.48,20.85]]){let o=box('nt41-top-hinged-glass-awning',x,y,F+.22,.78,.74,.12,'#a2bcba',tower);o.rotation.x=-.36}
wall('nt41-front-pink-base',2.12,0,F+.04,10.55,7.55,.16,pinkstone);
window('nt41-center-wide-green-glazing',-.12,3.04,F+.13,5.05,4.23,E,5,4);window('nt41-right-green-glazing',5.3,2.27,F+.13,3.1,5.0,E,3,5);
for(let i=0;i<4;i++){let y=8.28+i*2.86;window('nt41-left-narrow-upper-window',-2.38,y,F+.07,.86,1.40,E,1,1,false);window('nt41-mid-upper-window',.65,y,F+.07,1.53,1.12,E,2,1,false);window('nt41-right-wide-upper-window',4.25,y,F+.07,3.85,1.12,E,4,1,false)}
wall('nt41-front-left-recess-frame',-2.65,7.48,F+.065,.30,12.48,.29,brickTea);box('nt41-front-top-coping',2.2,H-.04,F+.04,10.58,.17,.26,'#77756f',E);
let S=group('nt41-south-side',E);S.position.set(-W/2-.04,0,0);S.rotation.y=-Math.PI/2;
for(let i=0;i<6;i++){let x=-D/2+(i+.5)*D/6;wall('nt41-south-vertical-pier',x-D/12,0,.10,.34,H,.34,brickTea,S);
 let q=window('nt41-south-ground-window',x,.80,.045,D/6-.53,1.80,S,4,2,false);
 for(let k=0;k<15;k++){let xx=x-(D/6-.65)/2+k*(D/6-.65)/14;box('nt41-ground-green-vertical-grille',xx,.81,.18,.045,1.81,.045,'#67776b',q);for(let yy of [.94+((k%3)*.26),1.74+((k%2)*.38)])box('nt41-staggered-grille-crossbar',xx+.14,yy,.188,.29,.045,.045,'#67776b',q)}
 let can=box('nt41-south-ground-green-eyebrow',x,2.64,.30,D/6-.46,.072,.62,green,S);can.rotation.x=-.12;
 window('nt41-south-second-window',x,3.70,.045,D/6-.62,2.18,S,4,2,false);
 for(let j=0;j<4;j++){let y=7.12+j*3.0;window('nt41-south-recessed-upper-row',x,y,.045,D/6-.65,1.54,S,3,1,false);box('nt41-south-horizontal-sill',x,y-.18,.20,D/6-.55,.18,.47,brickTea,S);if(j===0){let o=box('nt41-south-green-cage-canopy',x,y+.11,.48,D/6-.56,.07,.90,green,S);o.rotation.x=-.1;for(let k=0;k<14;k++)box('nt41-south-cage-bars',x-D/12+.39+k*.32,y-.71,.88,.04,.81,.045,'#687b6e',S);for(let yy of [y-.73,y-.33,y+.08])box('nt41-south-cage-horizontal',x,yy,.885,D/6-.60,.04,.04,'#687b6e',S)}}
}
wall('nt41-south-end-pier',D/2,0,.1,.36,H,.35,brickTea,S);
let roof=group('nt41-roof-cover',E);roof.userData.approximateExtent=true;
box('nt41-roof-deck',0,H-.04,0,W,.16,D,'#8f887b',roof);
for(let x of [-W/2,W/2])box('nt41-roof-parapet-side',x,H,0,.20,.48,D,'#a7a097',roof);
box('nt41-roof-parapet-end',0,H,-F,W,.48,.2,'#a7a097',roof);box('nt41-roof-front-parapet',2.13,H,F,10.54,.48,.20,'#a7a097',roof);
box('nt41-weathered-green-roof-cover',.1,H+.05,-5.2,12.5,.18,14.5,'#6e9f94',roof);
for(let i=0;i<18;i++)box('nt41-roof-cover-rib',-5.9+i*.7,H+.24,-5.2,.032,.027,14.5,'#9cbab0',roof);
box('nt41-rear-roof-service-mass',-2.1,H+.1,-13.2,5.4,1.15,3.1,'#b9b8ad',roof);
let ent=group('nt41-glass-entry',E);const X=-.12,ZZ=F+.22;
box('nt41-door-dark-backing',X,0,ZZ,5.0,2.85,.06,'#384c4a',ent);
for(let i=0;i<4;i++){let x=X-1.87+i*1.25;box('nt41-door-smoky-glass',x,.13,ZZ+.07,1.19,2.62,.06,'#617f7a',ent);for(let xx of [x-.595,x+.595])box('nt41-door-metal-frame',xx,.11,ZZ+.125,.06,2.70,.070,silver,ent);for(let y of [.10,2.78])box('nt41-door-frame-crossbar',x,y,ZZ+.13,1.25,.09,.06,silver,ent);box('nt41-metal-kickboard',x,.12,ZZ+.14,1.16,.29,.05,'#aeb3af',ent);if(i===1||i===2)rod('nt41-pull-handle',[x+(i===1?.38:-.38),.92,ZZ+.22],[x+(i===1?.38:-.38),1.84,ZZ+.22],.037,'#c5c4b6',ent)}
wall('nt41-granite-gold-signboard',X,3.06,ZZ+.30,5.63,.99,.83,pinkstone,E);
letters('nt41-gold-sign-cn','新北市召會三重會所',X,3.68,ZZ+.733,5.25,.56,gold,E);
letters('nt41-gold-sign-en','THE CHURCH IN NEW TAIPEI CITY',X,3.23,ZZ+.735,4.95,.17,'#c9ae79',E);
box('nt41-led-panel',X,2.89,ZZ+.24,4.48,.18,.24,'#243341',E);box('nt41-led-muted-strip',X,2.94,ZZ+.37,4.38,.05,.03,'#3e6957',E);for(let i=0;i<4;i++)box('nt41-under-sign-downlight',X-2.02+i*1.32,2.99,ZZ+.52,.20,.07,.20,'#dfdccc',E);
for(let x of [-2.93,2.73]){box('nt41-entry-wall-light',x,1.65,ZZ+.19,.22,.73,.19,'#dcdcd4',E);box('nt41-light-metal-cap',x,2.40,ZZ+.20,.24,.065,.21,'#777873',E)}
for(let x of [4.95,5.48]){let q=new T.Mesh(new T.CylinderGeometry(.11,.11,.22,14),mat('#515c5b'));q.rotation.x=Math.PI/2;q.position.set(x,.88,F+.18);q.name='nt41-paired-front-vent';E.add(q)}
let court=group('nt41-tiled-court',E);box('nt41-front-plaza',-1.31,-.12,F+3.77,11.98,.14,7.65,'#a7a19a',court);
if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=cv.height=512;let g=cv.getContext('2d');g.fillStyle='#aca7a1';g.fillRect(0,0,512,512);for(let row=-1;row<8;row++)for(let col=-1;col<7;col++){let x=col*96-(row%2)*48,y=row*64+50;for(let r=8;r<=65;r+=8){let n=Math.ceil(r*Math.PI/7);for(let k=0;k<n;k++){let a=Math.PI+k*Math.PI/n,b=a+Math.PI/n-.025;g.beginPath();g.arc(x,y,r,a,b);g.lineWidth=6.2;g.strokeStyle=['#a59d93','#c2bcb5','#b4aaa2'][((k+row+r)%3+3)%3];g.stroke()}}}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,2);court.children[0].material=new T.MeshStandardMaterial({map:tx,roughness:.95});}
box('nt41-tactile-path',-.85,-.005,F+3.9,.25,.035,7.30,'#d2c5a2',court);for(let i=0;i<35;i++)box('nt41-tactile-path-ridges',-.85,.033,F+.28+i*.20,.22,.018,.045,'#c8b28b',court);
let ramp=group('nt41-left-accessible-ramp',E);let r=box('nt41-left-ramp-slab',-4.72,.10,F+1.37,1.12,.15,2.85,'#babcb4',ramp);r.rotation.x=.085;
for(let x of [-5.27,-4.17]){for(let i=0;i<5;i++)box('nt41-ramp-rail-post',x,.20-i*.045,F+.2+i*.60,.045,.65,.045,silver,ramp);rod('nt41-ramp-rail',[x,.92,F+.12],[x,.70,F+2.65],.033,silver,ramp)}
const P=group('nt41-ledge-planter',E);wall('nt41-long-right-planter',3.83,0,F+2.53,.85,.72,5.0,brickTea,P);wall('nt41-planter-cap',3.83,.72,F+2.53,.97,.12,5.15,'#cbc5b8',P);
function shrub(n,x,y,z,scale,p=P){let b=new T.Mesh(new T.IcosahedronGeometry(scale,1),mat('#607f48'));b.scale.set(1.14,.74,1);b.position.set(x,y,z);b.name=n;p.add(b)}
for(let i=0;i<12;i++){shrub('nt41-planter-greenery',3.83,.95,F+.35+i*.38,.30);box('nt41-planter-square-light',3.34,.50,F+.46+i*.39,.035,.13,.16,'#585952',P)}
const G=group('nt41-right-garage',E);G.userData.interiorVerified=false;
wall('nt41-right-garage-post',4.7,0,F+6.94,.79,2.75,.82,brickTea,G);wall('nt41-right-garage-post',7.39,0,F+6.94,.76,2.75,.82,brickTea,G);
for(let x of [4.70,7.39]){box('nt41-garage-pillar-cap',x,2.73,F+6.94,1.02,.20,1.0,'#cec8b9',G);box('nt41-garage-column-light',x,1.45,F+7.38,.30,.72,.12,'#d7d9d0',G);for(let i=0;i<5;i++){let g=box('nt41-yellow-black-corner-guard',x,.08+i*.16,F+7.41,.31,.13,.07,i%2?'#c5a346':'#39413d',G);g.rotation.z=.30}}
let drive=box('nt41-declining-garage-slab',6.05,-.37,F+3.80,2.78,.16,7.60,'#698474',G);drive.rotation.x=-.095;
for(let x of [4.63,7.47])wall('nt41-driveway-side-retaining-wall',x,-.90,F+3.80,.20,.90,7.6,brickTea,G);box('nt41-garage-lower-shadow',6.05,-.93,F-.04,2.78,.93,.17,'#37423e',G);box('nt41-garage-ramp-foundation',6.05,-1.0,F+3.8,2.78,.42,7.60,'#606d64',G);
box('nt41-garage-warning-board',6.03,2.76,F+7.43,3.78,.56,.18,'#e6e0d3',G);
letters('nt41-garage-warning','車庫通道請勿停車',6.03,3.04,F+7.54,3.54,.48,'#a4776e',G);
let canopy=group('nt41-garage-green-roof',G);for(let side of [-1,1]){let panel=box('nt41-green-hipped-canopy',6.04+side*.88,3.21,F+4.9,1.90,.075,4.75,'#91b7a9',canopy);panel.rotation.z=-side*.20;rod('nt41-garage-roof-support',[6.04+side*1.65,3.12,F+2.52],[6.04+side*1.65,3.12,F+7.26],.032,'#a0b3a4',canopy)}
rod('nt41-roof-ridge',[6.04,3.61,F+2.53],[6.04,3.61,F+7.27],.035,'#a7bbae',canopy);
let fence=group('nt41-ornamental-front-gates',E);
for(let [x,w] of [[-5.15,4.0],[2.7,2.3]]){let q=group('nt41-open-black-gate-leaf',fence);for(let i=0;i<Math.round(w/.21);i++){let xx=x-w/2+i*.21;let y=1.87+.28*Math.sin(i/(w/.21)*Math.PI);box('nt41-black-gate-bar',xx,.4,F+7.32,.055,y-.4,.055,iron,q);let o=new T.Mesh(new T.TorusGeometry(.11,.018,6,14),mat(iron));o.name='nt41-scrollwork';o.position.set(xx,1.86,F+7.34);q.add(o);if(i>0)rod('nt41-gate-curved-top',[xx-.21,y,F+7.33],[xx,y,F+7.33],.04,iron,q)}for(let y of [.44,1.3])box('nt41-gate-horizontal',x,y,F+7.32,w,.07,.075,iron,q)}
for(let x of [-7.35,-3.18,4.02]){wall('nt41-front-gate-pillar',x,0,F+7.26,.61,2.0,.61,brickTea,fence);box('nt41-pillar-cap',x,1.98,F+7.26,.87,.19,.82,'#c5c1b6',fence)}
for(let x of [-6.58,-5.9,-5.18,2.6,3.25]){wall('nt41-front-planter-box',x,0,F+7.0,.78,.48,.73,brickTea,fence);shrub('nt41-front-plant',x,.80,F+7.04,.29,fence);for(let i=0;i<4;i++)rod('nt41-red-leaved-plant',[x,.55,F+7.0],[x+Math.cos(i*1.57)*.23,.97+((i+1)%2)*.12,F+7.0+Math.sin(i*1.57)*.23],.044,'#8e5350',fence)}
let C=group('nt41-neighbor-context',s);C.visible=context;C.userData.isHall=false;
box('nt41-datong-road',0,-.20,F+11.1,W+13,.17,7.25,'#888d8c',C);box('nt41-south-lane',-W/2-2.1,-.16,-.12,4.1,.15,D+16,'#8b908d',C);
box('nt41-north-neighbor-mass',W/2+3.7,0,F-1.2,7.0,10.0,13.0,'#888780',C);box('nt41-south-front-neighbor',-W/2-6.6,0,F-3.8,5.5,12.0,12.0,'#aeb2ac',C);
return {s,w:W+1,d:D+8,h:TOWER,footprint:[W,D]};
}
