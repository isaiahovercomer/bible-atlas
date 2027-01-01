import * as T from '../vendor/three/three.module.min.js';
// Taipei 34 at 5 Heping East Rd third floor, shared 12-floor Fulushou building, 2025 street.
export function taipeiThirtyfour(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=24.2,D=20.4,F=D/2,H=37.0,beige='#a6a99f',tone='#c5c6bd',blackstone='#42484a',brownL='#4f4542',glz='#75999f',steel='#babfb7';
s.userData={publicFrontageVerified:true,documentedHostFloors:12,documentedHallFloor:3,unitVerified:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-01',sharedAddress:'5/7',independentChurchSignVerified:false};
const R=group('t34-site');R.position.x=context?0:.8;R.position.z=context?0:-7.8;
const P=group('t34-shared-host',R);P.userData.isHall=false;
function cladding(n,x,y,z,w,h,d,c,p=P,stone=false){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let k='t34'+c+w+'x'+h+'x'+d;if(!tiles.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=stone?'#777b79':'#aaa99c';g.fillRect(0,0,256,256);let nx=stone?5:32,ny=stone?5:32;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){g.fillStyle=stone?['#424949','#484d4f','#3d4447'][(i+3*j)%3]:['#b6b7ab','#bcbbb0','#b1b5a9'][(i+3*j)%3];g.fillRect(i*256/nx+.35,j*256/ny+.35,256/nx-.7,256/ny-.7);if(stone){for(let z=0;z<55;z++){let xx=i*256/nx+(z*19%49),yy=j*256/ny+(z*29%49);g.fillStyle=z%3===0?'#616663':'#31383a';g.fillRect(xx,yy,.7,.8)}}}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,Math.max(w,d)/(stone?4:2.6)),Math.max(.4,h/(stone?4:2.6)));tiles.set(k,new T.MeshStandardMaterial({map:t,roughness:stone?.49:.85}));}o.material=tiles.get(k)}return o}
function window(n,x,y,z,w,h,p=P,cols=2,rows=1,c=glz){let q=group(n,p);box('t34-dark-window-recess',x,y,z,w+.09,h+.08,.09,'#68716e',q);box('t34-blue-green-glass',x,y+.04,z+.060,w,h,.045,c,q);for(let i=0;i<=cols;i++)box('t34-silver-vertical-window-frame',x-w/2+i*w/cols,y+.04,z+.09,.055,h,.045,steel,q);for(let i=0;i<=rows;i++)box('t34-silver-horizontal-window-frame',x,y+.04+i*h/rows,z+.094,w,.057,.046,steel,q);return q}
const L=group('t34-dark-granite-podium',P);
cladding('t34-podium-rear',0,0,-1.3,W,7.1,D-2.6,blackstone,L,true);
cladding('t34-street-granite-beam',0,3.30,F+.06,W+.12,.78,.42,blackstone,L,true);
cladding('t34-top-granite-belt',0,6.18,F+.08,W+.12,.75,.40,blackstone,L,true);
for(let x of [-11.92,-7.3,-2.7,2.4,7.1,11.94])cladding('t34-podium-granite-pier',x,0,F+.01,.37,6.92,.48,blackstone,L,true);
const Z=F+.22, q=group('t34-second-floor-glass',L);
for(let [x,w] of [[-9.6,3.9],[-5.0,4.0],[-.15,4.6],[4.72,4.2],[9.55,4.1]])window('t34-second-floor-wide-glass',x,4.09,Z-.11,w,2.03,q,2,1,'#8b9b99');
const blinds=group('t34-vertical-white-blinds',q);
for(let [x,w] of [[-.15,4.6],[4.72,4.2],[9.55,4.1]])for(let i=0;i<Math.floor(w/.109);i++)box('t34-white-vertical-blind',x-w/2+.05+i*.109,4.18,Z+.012,.065,1.87,.028,'#cccfc9',blinds);
box('t34-workdo-blue-small-board',-9.6,4.46,Z+.018,3.68,1.10,.07,'#51658e',q);letters('t34-workdo-label','WorkDo',-9.6,5.18,Z+.060,3.35,.54,'#e9ece5',q);letters('t34-workdo-subtext','智慧行動辦公',-9.6,4.80,Z+.060,3.05,.27,'#f2eeda',q);
const E=group('t34-shared-entrance',R);E.userData.isHall=false;E.userData.publicSharedEntrance=true;
const X=-.5,GZ=F-2.22;
box('t34-dark-recess-doorway',X,0,GZ,2.88,3.10,.19,'#283033',E);for(let x of [X-1.5,X+1.5])cladding('t34-entry-black-stone-jamb',x,0,F-.54,.35,3.34,1.45,blackstone,E,true);
const stair=group('t34-entry-stairs',E);for(let i=0;i<5;i++){let z=F-.2-i*.32;cladding('t34-black-granite-step',X,0,z,2.76,.135*(i+1),.38,blackstone,stair,true)}
rod('t34-recess-silver-handrail',[X-1.21,.85,F-.34],[X-1.21,1.42,F-1.98],.025,'#aaaead',stair);for(let i=0;i<3;i++){let z=F-.34-i*.82;rod('t34-handrail-post',[X-1.21,.15+i*.28,z],[X-1.21,.85+i*.28,z],.022,'#aaaead',stair)}
box('t34-entry-silver-dark-glass-door',X,.67,GZ+.12,2.30,2.27,.09,'#3c4748',E);for(let x of [X-1.10,X,X+1.1])box('t34-door-frame',x,.68,GZ+.18,.057,2.27,.06,'#606a68',E);box('t34-door-handle',X+.22,1.03,GZ+.238,.05,.63,.045,'#9ba6a4',E);
cladding('t34-black-number-pier',X+1.69,0,F+.02,.62,3.38,.33,blackstone,E,true);
letters('t34-door-number-5','5',X+1.49,2.38,F+.204,.23,.31,'#d5d1ba',E);
letters('t34-door-number-7','7',X+1.82,2.38,F+.204,.23,.31,'#d5d1ba',E);box('t34-number-pier-small-light-plate',X+1.80,1.81,F+.211,.19,.31,.04,'#c2c3b7',E);
let floor=group('t34-tiled-public-porch',R);cladding('t34-dark-public-tiled-porch',0,-.09,F-1.03,W,.09,2.7,blackstone,floor,true);for(let i=0;i<34;i++)box('t34-pale-diamond-walkway-inlay',-11.5+i*.69,.004,F+.37,.21,.014,.24,'#d3c7b0',floor);
function shop(n,x,w,color,label,ptext){let g=group(n,R);g.userData.isHall=false;g.userData.observedDate='2025-01';box('t34-shop-dark-display',x,.05,F-.80,w,2.90,.11,'#52615a',g);for(let j=0;j<=Math.ceil(w/1.15);j++)box('t34-shop-window-metal-jamb',x-w/2+j*w/Math.ceil(w/1.15),.07,F-.72,.05,2.83,.05,'#969d93',g);box('t34-storefront-awning',x,2.58,F+.11,w,.78,.32,color,g);letters('t34-shop-label-'+n,label,x,2.99,F+.282,w-.34,.57,ptext,g);return g}
shop('t34-shop-weme',-4.8,4.65,'#343c3c','weme','#f1ede5');
shop('t34-shop-snow',-9.6,4.7,'#dfdfd5','SNOW FACTORY','#404d59');
const drug=shop('t34-shop-cosmed',7.2,9.1,'#da6a3d','COSMED 康是美','#f2e8db');for(let i=0;i<5;i++){let x=7.2-3.5+i*1.15;box('t34-shop-abstract-shelf',x,.24,F-.56,.63,1.37,.16,'#a8b2a5',drug);for(let j=0;j<4;j++)box('t34-shop-shelf-band',x,.36+j*.30,F-.46,.61,.04,.035,['#c8b99e','#8fa9b9','#b3b09d','#8d9d87'][j],drug)}box('t34-independent-orange-cross-decoration',10.88,2.71,F+.296,.51,.53,.04,'#eee8d8',drug);box('t34-cross-horizontal-business-mark',10.88,2.90,F+.3,.79,.19,.04,'#eee8d8',drug);
box('t34-closed-narrow-other-shutter',2.29,.08,F-.40,1.34,2.64,.16,'#7e8179',R);for(let i=0;i<24;i++)box('t34-narrow-silver-shutter-ribs',2.29,.10+i*.107,F-.307,1.31,.032,.028,'#414846',R);
const U=group('t34-upper-residential',P);
cladding('t34-cream-gray-residential-envelope',0,6.90,-.40,W-.54,H-6.90,D-.3,beige,U);
for(let x of [-11.62,-8.60,-6.0,-3.9,3.9,6.0,8.60,11.62])box('t34-pale-vertical-frame',x,6.85,F+.07,.25,H-6.85,.35,tone,U);
for(let [name,x] of [['t34-brown-louver-west',-7.2],['t34-brown-louver-east',7.2]]){let l=group(name,U);box('t34-brown-vertical-shaft',x,6.92,F+.13,2.05,H-6.92,.27,brownL,l);for(let i=0;i<250;i++)box('t34-dark-louver-slat',x,7+i*.119,F+.299,2.02,.035,.056,'#58514d',l)}
for(let i=0;i<10;i++){let y=7.11+i*2.985;for(let [x,w] of [[-10.0,2.40],[-4.55,2.42],[0,5.45],[4.55,2.42],[10.0,2.40]]){window('t34-residential-front-window',x,y+.42,F+.02,w,1.46,U,w>4?4:2,1,i%4===0?'#90b7ba':glz);box('t34-pale-projecting-window-sill',x,y+.34,F+.20,w+.14,.12,.49,tone,U);if(w>4)box('t34-horizontal-central-bay-band',x,y+1.86,F+.20,w+.18,.16,.41,tone,U)}}
const east=group('t34-east-partly-observed-wall',P);east.position.set(W/2-.18,0,0);east.rotation.y=Math.PI/2;east.userData.partlyObscured=true;for(let i=0;i<3;i++){let y=7.13+i*2.985;window('t34-east-partly-visible-window',-6.1,y+.42,.07,2.45,1.4,east,2,1,'#78928f')}
const west=group('t34-west-partly-observed-wall',P);west.position.set(-W/2+.18,0,0);west.rotation.y=-Math.PI/2;west.userData.partlyObscured=true;for(let y of [9.0,15.0,21.0,27.0,33.0])box('t34-west-neutral-seam',0,y,.05,D-1.2,.055,.06,'#a6aaa0',west);
const rear=group('t34-unknown-rear-mass',P);rear.userData.verified=false;box('t34-neutral-rear-facade',0,6.91,-D/2-.04,W-.55,H-6.91,.12,'#a9aca2',rear);
const roof=group('t34-roof-deck',P);roof.userData.approximate=true;box('t34-gray-light-flat-roof',0,H-.12,-.40,W-.62,.19,D-.55,'#b8bfc1',roof);
for(let x of [-W/2+.40,W/2-.40])box('t34-roof-parapet',x,H-.02,-.40,.22,.73,D-.54,'#b3b7b0',roof);for(let z of [-F+.30,F-.38])box('t34-roof-parapet',0,H-.02,z,W-.62,.73,.20,'#b3b7b0',roof);
cladding('t34-central-roof-stair-volume',0,H,-1.34,7.6,2.16,10.0,beige,roof);box('t34-central-dark-roof-slab',0,H+2.10,-1.34,7.69,.22,10.1,'#666e6d',roof);
let tank=new T.Mesh(new T.CylinderGeometry(.75,.75,.95,24),mat('#dadbd2'));tank.position.set(-1.12,H+2.8,.9);tank.name='t34-white-roof-water-tank';roof.add(tank);box('t34-roof-vent',1.82,H+2.30,-2.1,.62,.43,.75,'#a3aba6',roof);
const C=group('t34-context',R);C.userData.isHall=false;C.visible=context;
box('t34-public-sidewalk',0,-.14,F+1.92,W+5.6,.12,3.18,'#a7aba3',C);box('t34-road',0,-.23,F+6.7,W+18,.13,6.6,'#89908d',C);
const trees=group('t34-roadside-trees',C);for(let x of [-8.5,8.9]){rod('t34-roadside-tree-trunk',[x,0,F+3.0],[x+.23,6.6,F+3.0],.19,'#827362',trees);for(let i=0;i<6;i++){let o=new T.Mesh(new T.IcosahedronGeometry(1.4,1),mat(['#617f54','#6d895c','#536e4e'][i%3]));o.position.set(x+(i%3-1)*.76,6.05+Math.floor(i/3)*.89,F+3+(i%2-.5)*.85);o.name='t34-roadside-tree-canopy';trees.add(o)}}
return {s,w:W,d:D,h:H+3.3,footprint:[W,D]};
}
