import * as T from '../vendor/three/three.module.min.js';
// New Taipei 46 Tamsui Jinzuan office shared building, 7F, 2024 street and separate public plaque photograph.
export function newtaipeiTamsui(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=54,D=28,F=D/2,H=34.6,stone='#b9aaa9',tile46='#c5b9bb',pink='#b99a91',darkP='#8c838a',glass46='#748b9e',gold46='#d6c29a',foliage='#72915c';
s.userData={reportedHostFloors:10,documentedHallFloor:7,officialBuilding:'淡江科學園區金鑽大樓',unitVerified:false,publicFrontageVerified:true,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2024-01',plaqueSource:'真理大學宗教網站資料照片（拍攝日期未載）'};
const R=group('nt46-site');R.position.z=context?0:-16.4;R.position.x=context?0:-4.0;
const P=group('nt46-shared-host',R);P.userData.isHall=false;
function tiled(n,x,y,z,w,h,d,c,p=P,big=false){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let k='nt46'+c+w+'x'+h+'x'+d+big;if(!tiles.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d'),N=big?8:32;g.fillStyle=big?'#a2918c':'#aaa0a3';g.fillRect(0,0,256,256);let palette=c===pink?['#c5a9a1','#c3a59e','#bc9f97']:c===darkP?['#9a9196','#9c9397','#978c94']:['#ccc1c1','#c8bcbd','#c5b9bb'];let u=256/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){g.fillStyle=palette[(i+j*3)%palette.length];g.fillRect(i*u+.5,j*u+.5,u-1,u-1)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(.7,Math.max(w,d)/(big?5.7:3.2)),Math.max(.7,h/(big?5.7:3.2)));tiles.set(k,new T.MeshStandardMaterial({map:tx,roughness:.86}));}o.material=tiles.get(k)}return o}
function pane46(n,x,y,z,w,h,p=P,c=glass46,cols=3){let q=group(n,p);box('nt46-dark-recess',x,y-.035,z-.06,w+.16,h+.12,.14,'#545c5f',q);box('nt46-glazing',x,y,z+.03,w,h,.06,c,q);for(let i=0;i<=cols;i++)box('nt46-mullion',x-w/2+i*w/cols,y,z+.075,.06,h,.047,'#a5a5a2',q);for(let i=0;i<=1;i++)box('nt46-glazing-horizontal',x,y+i*h,z+.078,w,.055,.047,'#989b9d',q);return q}
function air(x,y,z,p){let q=group('nt46-air-conditioner',p);box('nt46-ac-case',x,y,z,.73,.56,.35,'#c2c1ba',q);let a=new T.Mesh(new T.TorusGeometry(.155,.026,7,20),mat('#87918e'));a.position.set(x-.10,y+.28,z+.18);q.add(a);return q}
tiled('nt46-gold-diamond-main-wing',0,6.80,0,W,H-6.80,D,tile46);
tiled('nt46-ground-shared-core',0,0,-3.30,W,6.8,D-6.6,darkP);
const upper=group('nt46-upper-office-bays',P);
for(let i=0;i<8;i++){let y=7.28+i*3.28;for(let x of [-23.15,-18.95,-14.65,-10.35,-6.05,6.05,10.35,14.65,18.95,23.15]){pane46('nt46-deep-office-window',x,y+.15,F+.05,3.36,1.71,upper,i%3===1?'#839aab':'#8b9494',3);tiled('nt46-overhang-window-recess-sill',x,y-.10,F+.40,3.85,.62,.89,tile46,upper);if((i+Math.round(x))%4===0){air(x-.88,y+.09,F+.62,upper);air(x+.24,y+.09,F+.62,upper)}}}
for(let x of [-26.5,-21.0,-16.8,-12.5,-8.2,-3.86,3.86,8.2,12.5,16.8,21.0,26.5])tiled('nt46-office-vertical-pilaster',x,6.72,F+.36,.56,H-6.72,.78,tile46,upper);
const tower=group('nt46-glass-tower',P);
tiled('nt46-tower-pink-rim',0,6.55,F+.24,7.12,H-4.4,1.8,pink,tower,true);
for(let i=0;i<9;i++)pane46('nt46-tower-blue-glass-row',0,7.30+i*3.01,F+1.18,4.89,2.94,tower,i%4===0?'#6986a4':'#7d96ae',3);
box('nt46-tower-crown',0,H+2.22,F+.4,7.65,.25,1.98,'#d3c7c0',tower);
box('nt46-tower-crown-upper-ledge',0,H+2.48,F+.57,7.8,.16,2.0,'#d3c7c0',tower);
let diamond=box('nt46-tower-decorative-diamond',0,H+1.42,F+1.39,.56,.56,.06,'#a28c83',tower);diamond.rotation.z=Math.PI/4;
const S=group('nt46-side-office-wall',P);S.rotation.y=Math.PI/2;S.position.x=W/2;
for(let i=0;i<10;i++){let y=.60+i*3.28;for(let x of [-10.3,-5.8,-1.2,3.2,7.6,11.3]){pane46('nt46-side-window',x,y+.25,.07,3.33,1.65,S,glass46,3);if(i%3===1)air(x-.75,y+.05,.30,S)}}
const E=group('nt46-common-entrance',P);E.userData.isHall=false;
box('nt46-common-raised-terrace',0,0,F-1.6,W-1.0,.88,8.3,'#a18e89',E);
tiled('nt46-entry-stone-frame-top',0,6.15,F+.46,38.8,.72,1.27,darkP,E);
for(let x of [-18.8,18.8])tiled('nt46-entry-stone-frame-pier',x,0,F+.37,1.1,6.85,.98,darkP,E);
tiled('nt46-rose-pink-entrance-lintel',0,4.84,F+.23,37.0,1.65,1.1,pink,E,true);
for(let x of [-14.54,-4.53,4.53,14.54]){let p=group('nt46-pink-column',E);let col=new T.Mesh(new T.CylinderGeometry(.55,.55,6.03,14),mat(pink));col.position.set(x,3.9,F+.55);p.add(col);for(let y of [.88,3.90,6.61]){let ring=new T.Mesh(new T.CylinderGeometry(.60,.60,.12,14),mat('#b4a29b'));ring.position.set(x,y,F+.55);p.add(ring)}box('nt46-square-column-cap',x,6.64,F+.55,1.32,.20,1.36,'#c7b6b0',p)}
box('nt46-recessed-porch-ceiling',0,4.70,F-1.98,37,.14,4.3,'#c0b8a6',E);
for(let i=0;i<125;i++)box('nt46-linear-soffit-slat',-18.3+i*.295,4.674,F-1.96,.016,.022,4.3,'#8d8880',E);
for(let x of [-10.2,10.2]){pane46('nt46-shared-recessed-glass-door',x,1.0,F-4.0,8.1,2.65,E,'#737c76',6);pane46('nt46-upper-lobby-transom',x,3.88,F-4.0,8.3,.85,E,'#7d8179',7);for(let v of [x-.28,x+.28])box('nt46-door-brass-handle',v,1.73,F-3.84,.045,.45,.065,'#a9a18e',E)}
const A=group('nt46-arch',E);
tiled('nt46-central-arch-tower-stone',0,.85,F+.73,7.22,5.67,1.56,darkP,A,true);
for(let y of [1.53,2.34,3.15,3.98,4.8,5.69]){if(y<4.74){let cut=y>3.48?Math.sqrt(1.31*1.31-(y-3.48)**2):1.31;for(let sign of [-1,1])box('nt46-arch-horizontal-stone-band',sign*(3.60+cut)/2,y,F+1.55,3.60-cut,.075,.045,'#746e77',A)}else box('nt46-arch-horizontal-stone-band',0,y,F+1.55,7.2,.075,.045,'#746e77',A)}
box('nt46-arch-coping',0,6.45,F+.73,7.45,.22,1.76,'#736e77',A);
let ar=new T.Shape();ar.moveTo(-1.26,0);ar.lineTo(1.26,0);ar.lineTo(1.26,2.40);ar.absarc(0,2.40,1.26,0,Math.PI,false);ar.lineTo(-1.26,0);let ap=new T.Mesh(new T.ShapeGeometry(ar,32),mat('#576d71'));ap.position.set(0,1.08,F+1.545);ap.name='nt46-gold-framed-arched-glass';A.add(ap);
for(let i=0;i<=12;i++){let a=i*Math.PI/12,b=(i+1)*Math.PI/12;rod('nt46-arch-masonry-radial',[(1.31)*Math.cos(a),3.48+1.31*Math.sin(a),F+1.58],[(1.31)*Math.cos(b),3.48+1.31*Math.sin(b),F+1.58],.061,'#b9a690',A);if(i<=12)rod('nt46-gold-fan-spoke',[0,3.48,F+1.59],[1.25*Math.cos(a),3.48+1.25*Math.sin(a),F+1.59],.022,gold46,A)}
for(let x of [-1.0,-.5,0,.5,1])box('nt46-gold-vertical-arch-mullion',x,1.08,F+1.60,.042,2.43,.043,gold46,A);for(let y of [1.08,1.88,2.67,3.48])box('nt46-gold-arch-horizontal-mullion',0,y,F+1.60,2.55,.040,.04,gold46,A);
const ht=letters('nt46-host-title','淡江科學園區',0,5.42,F+1.61,4.43,.50,gold46,A),hs=letters('nt46-host-subtitle','金鑽大樓',0,4.99,F+1.61,2.80,.32,gold46,A);if(typeof document!=='undefined')for(let o of [ht,hs]){let cv=document.createElement('canvas');cv.width=850;cv.height=120;let g=cv.getContext('2d'),t=o.userData.text;g.font='bold 99px Microsoft JhengHei,sans-serif';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#7d7969';g.lineWidth=2;g.fillStyle='#d7c39b';g.shadowColor='#70665e';g.shadowOffsetX=4;g.shadowOffsetY=5;for(let i=0;i<t.length;i++){let x=cv.width*(i+.5)/t.length;g.strokeText(t[i],x,57);g.fillText(t[i],x,57)}let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;o.material=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})}
const stair=group('nt46-common-steps',E);for(let x of [-10.4,9.5])for(let j=0;j<6;j++)box('nt46-recessed-tile-step',x,0,F+3.33-j*.36,4.68,.14*(j+1),.44,'#9e8f8b',stair);
const ramp=group('nt46-common-ramp',E);let r=box('nt46-accessible-sloped-walkway',13,0.40,F+2.11,2.30,.14,4.18,'#b1a09d',ramp);r.rotation.x=.20;for(let x of [11.91,14.09]){rod('nt46-stainless-ramp-rail',[x,.83,F+4.30],[x,1.45,F+.87],.035,'#c3c4be',ramp);for(let j=0;j<4;j++)rod('nt46-stainless-ramp-post',[x,.26+j*.20,F+4.30-j*1.14],[x,.83+j*.20,F+4.30-j*1.14],.027,'#c3c4be',ramp)}
const lawn=group('nt46-landscaped-podium',R);for(let [x,w] of [[-21.5,8.2],[-4.0,8.8],[20.25,7.1]]){tiled('nt46-raised-pink-planter',x,0,F+3.12,w,.93,2.28,pink,lawn,true);box('nt46-planter-soil',x,.91,F+3.12,w,.10,2.25,'#716d52',lawn);if(context)for(let j=0;j<Math.ceil(w/.49);j++){let m=new T.Mesh(new T.IcosahedronGeometry(.66,1),mat(foliage));m.position.set(x-w/2+.35+j*w/Math.ceil(w/.49),1.22+(j%3)*.10,F+3.12);m.scale.set(1,.70,1.15);lawn.add(m)}}
for(let x of [-22.8,22.8]){tiled('nt46-ground-side-office-extension',x,.0,F-1.5,7.75,6.84,3.0,darkP,P);pane46('nt46-lower-side-office-glass',x,3.92,F+.045,6.62,1.82,P,'#82918f',4);if(x>0)pane46('nt46-other-business-ground-window',x,.91,F+.06,6.65,2.67,P,'#738482',4)};const shop=group('nt46-left-shop',P);shop.userData.isHall=false;box('nt46-left-other-business-shutter',-23.1,.86,F+.1,5.2,3.19,.12,'#96968d',shop);for(let j=0;j<30;j++)box('nt46-shop-shutter-slat',-23.1,.90+j*.10,F+.173,5.2,.022,.025,'#b1b0a6',shop);
box('nt46-roof',0,H,0,W,.18,D,'#adaaa6',P);for(let z of [-F+.12,F-.12])box('nt46-roof-parapet',0,H,z,W,.51,.22,'#d0c9c4',P);for(let x of [-26.88,26.88])box('nt46-roof-side-parapet',x,H,0,.22,.51,D,'#d0c9c4',P);for(let x of [-17.4,12.0])tiled('nt46-roof-setback-service-core',x,H,-3.5,8,1.25,9,darkP,P);
if(context)box('nt46-plaza-walkway',0,-.06,F+3.4,W+2,.11,6.5,'#b0a39b',R);const C=group('nt46-context',R);C.userData.isHall=false;const silver=group('nt46-far-silver-building',C);silver.userData.isHall=false;
if(context){tiled('nt46-silver-building-context-mass',44,0,-4,25,33,25,tile46,silver);for(let i=0;i<10;i++)for(let x of [34,39,44,49,54])pane46('nt46-silver-context-window',x,1+i*3.12,8.55,3.7,1.55,silver,glass46,3);box('nt46-front-road',0,-.11,F+9.2,W+14,.10,6.7,'#727c81',C)}
const art=group('nt46-isolated-plaque',s);art.visible=false;art.userData.isHall=true;art.userData.isIsolatedReconstruction=true;
box('nt46-plaque-wood-panel',0,0,0,8.2,4.35,.20,'#ad835c',art);
box('nt46-plaque-dark-wood-frame',0,.65,.16,7.35,3.0,.18,'#865b43',art);
box('nt46-plaque-frosted-glass',0,.77,.269,7.10,2.77,.05,'#b9cbc3',art);
let L=group('nt46-plaque-red-round-emblem',art);L.position.set(-2.18,2.15,.31);
for(let radius of [.93,.82]){let ring=new T.Mesh(new T.TorusGeometry(radius,.029,8,48),mat('#b32e37'));L.add(ring)}
rod('nt46-emblem-diagonal',[-.57,-.57,0],[.57,.57,0],.040,'#bf3940',L);rod('nt46-emblem-diagonal',[-.57,.57,0],[.57,-.57,0],.040,'#bf3940',L);
for(let [t,x,y,w,h] of [['EN',0,.57,.49,.32],['Ρ',0,.27,.23,.27],['Τ',-.58,0,.28,.32],['Ω',.58,0,.33,.35],['Ι',0,-.28,.19,.28],['Σ',0,-.60,.34,.32]])letters('nt46-emblem-letter',t,x,y,.016,w,h,'#b32f37',L);
letters('nt46-plaque-church','新北市召會',1.30,2.61,.317,3.65,.91,'#b32f37',art);letters('nt46-plaque-name','淡水區會所',1.30,1.67,.317,3.65,.91,'#b32f37',art);
return {s}}
