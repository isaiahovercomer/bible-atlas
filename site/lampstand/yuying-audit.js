import * as T from '../vendor/three/three.module.min.js'
import {atlas} from './atlas18.js?v=135'
// Shared residential host only. Official meeting address says 9F, not any particular window or the whole floor.
export function yuying(context=false){
const s=new T.Group();s.userData={sharedHost:true,meetingFloor:9,unitVerified:false};const matCache=new Map(),unitGeo=new T.BoxGeometry(1,1,1),tile='#bba7a0',podium='#a6a39b',glass='#718083',glassDark='#535e62',metal='#8d9390',red='#995b50',roof='#777e7a',stone='#adaba3',black='#3b4243';
function mat(c){if(!matCache.has(c))matCache.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return matCache.get(c)}
function group(n,parent=s){let g=new T.Group();g.name=n;parent.add(g);return g}
function box(n,x,y,z,w,h,d,c,p=s,angle=0){let o=new T.Mesh(unitGeo,mat(c));o.scale.set(w,h,d);o.position.set(x,y+h/2,z);o.rotation.y=angle;o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,ink,p=s){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*150);cv.height=Math.ceil(h*150);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.88/word.length,cv.height*.85))+'px "Microsoft JhengHei",sans-serif';g.fillStyle=ink;for(let i=0;i<word.length;i++){g.shadowColor='#e0d9cb';g.shadowOffsetX=2;g.shadowOffsetY=2;g.fillText(word[i],cv.width*(i+.5)/word.length,cv.height/2)}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.userData.text=word;o.name=n;p.add(o);return o}
const rings=atlas.yuying.foot.rings,height=59,podiumH=11.60,step=(height-podiumH)/13,pts=r=>r.map(([x,y])=>new T.Vector2(x,y));
const shape=new T.Shape(pts(rings[0]));for(const r of rings.slice(1))shape.holes.push(new T.Path(pts(r)));
function prism(n,y,h,c,parent){const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new T.Mesh(g,mat(c));m.position.y=y;m.name=n;parent.add(m);return m}
const host=group('yy-courtyard-host');host.userData.isHall=false;prism('yy-host-podium-shell',0,podiumH,podium,host);prism('yy-host-upper-shell',podiumH,height-podiumH,tile,host);prism('yy-host-roof-courtyard-ring',height,.20,roof,host);const courtyardGeo=new T.ShapeGeometry(new T.Shape(pts(rings[1])));courtyardGeo.rotateX(-Math.PI/2);const court=new T.Mesh(courtyardGeo,mat('#8c9288'));court.name='yy-courtyard-neutral-ground';court.position.y=.035;court.material.side=T.DoubleSide;host.add(court);
const F=group('yy-pink-tile-facades',host),B=group('yy-stone-podium',host);const batches=new Map();
function batch(p,c,x,y,z,w,h,d,a=0){let key=p.name+'|'+c,l=batches.get(key);if(!l){l={p,c,rows:[]};batches.set(key,l)}l.rows.push([x,y+h/2,z,w,h,d,a])}
function face(p,c,edge,off,y,out,w,h,d){const [x,z,a]=edge;batch(p,c,x+off*Math.cos(a)+out*Math.sin(a),y,z-off*Math.sin(a)+out*Math.cos(a),w,h,d,a)}
// Public mass and representative facade pattern only; avoid identifying private apartment windows.
for(let i=0;i<rings[0].length-1;i++){
 const [x1,y1]=rings[0][i+1],[x2,y2]=rings[0][i],dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);if(len<1.45)continue;const a=Math.atan2(dy,dx),edge=[(x1+x2)/2,-(y1+y2)/2,a],bays=Math.max(1,Math.round(len/4.35)),unit=len/bays;
 const front=len>50&&Math.cos(a)>.7;
 for(let k=0;k<bays;k++){
  let off=(k+.5)*unit-len/2;const xx=edge[0]+off*Math.cos(a),zz=edge[1]-off*Math.sin(a);const entrance=front&&Math.abs(xx-.27)<9.0&&Math.abs(zz-1.58)<10;
  // Gray stone commercial podium is independent of the church, no labels assigning shops to it.
  if(!entrance){face(B,'#5d635f',edge,off,.08,.11,unit*.78,3.85,.10);if(k%3!==0){for(let j=0;j<27;j++)face(B,'#757a75',edge,off,.14+j*.141,.20,unit*.76,.031,.045)}else{for(let m=-1;m<=1;m++)face(B,metal,edge,off+m*unit*.24,.12,.22,.045,3.78,.07)}
   face(B,stone,edge,off-unit*.47,0,.20,.24,4.55,.24);face(B,black,edge,off-unit*.47,0,.25,.34,.82,.35);
   for(let j=0;j<2;j++){let y=4.62+j*3.45;face(B,glassDark,edge,off,y+.37,.12,unit*.68,2.10,.08);face(B,metal,edge,off-unit*.21,y+.40,.20,.05,2.0,.06);face(B,metal,edge,off+unit*.21,y+.40,.20,.05,2.0,.06);if(k%5===2&&front){face(B,'#79aa92',edge,off,y+.28,.95,unit*.88,.095,1.65);face(B,'#547b69',edge,off,y+.24,1.79,unit*.90,.07,.07)}}
  }
  for(let j=0;j<13;j++){
   let y=podiumH+j*step;const bayType=(k+i*3)%6;const out=bayType===0||bayType===5?.82:.13;
   if(bayType===0||bayType===5)face(F,tile,edge,off,y,out-.16,unit*.88,step,.44);
   const brick=bayType===2||bayType===4,wx=off-(brick?unit*.105:0),ww=unit*(brick?.52:.70);face(F,bayType===0?glassDark:glass,edge,wx,y+.70,out+.09,ww,1.82,.12);
   for(let t=-1;t<=1;t++)face(F,metal,edge,wx+t*ww*.30,y+.70,out+.17,.046,1.82,.055);
   face(F,metal,edge,wx,y+1.82,out+.17,ww,.048,.06);
   if(brick){face(F,red,edge,off+unit*.34,y+.89,.15,unit*.28,1.55,.08);for(let q=0;q<5;q++)face(F,'#ad756b',edge,off+unit*.34,y+1.0+q*.25,.21,unit*.27,.025,.03)}
   if(bayType===1||bayType===3){face(F,'#c2b2a7',edge,off,y+.46,.58,unit*.82,.16,.99);for(let m=-4;m<=4;m++)face(F,'#b4baba',edge,off+m*unit*.086,y+.62,1.05,.039,.79,.06);face(F,'#b4baba',edge,off,y+1.40,1.05,unit*.79,.06,.06)}
  }
 }
 if(len>8&&i%3===0){const g=group('yy-roof-representative-gable',host);g.position.set(edge[0],height+.84,edge[1]);g.rotation.y=a;let sh=new T.Shape();sh.moveTo(-Math.min(len/2,2.4),0);sh.lineTo(0,.78);sh.lineTo(Math.min(len/2,2.4),0);sh.closePath();let m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:false}),mat('#a3a098'));m.position.z=.05;g.add(m)}
 for(const y of [4.45,8.10,podiumH-.18])face(B,'#b3ada2',edge,0,y,.18,len,.18,.35);
 face(F,'#989b94',edge,0,height+.19,.04,len,.65,.25);face(F,'#b9b1a6',edge,0,height+.84,.04,len,.10,.36);
}
// Courtyard walls use restrained generic strips: roof outline known, interior cannot be inferred.
for(let i=0;i<rings[1].length-1;i++){const [x1,y1]=rings[1][i+1],[x2,y2]=rings[1][i],len=Math.hypot(x2-x1,y2-y1);if(len<2)continue;const a=Math.atan2(y2-y1,x2-x1),edge=[(x1+x2)/2,-(y1+y2)/2,a],bays=Math.max(1,Math.round(len/4.8));for(let j=0;j<13;j++)for(let k=0;k<bays;k++)face(F,'#677173',edge,(k+.5)*len/bays-len/2,podiumH+j*step+.9,-.10,len/bays*.62,1.66,.09);face(F,'#94988f',edge,0,height+.19,0,len,.65,.25)}
// Main public entrance: frontage is at actual 280 ground marker, geometry projected slightly outside host shell.
const E=group('yy-arched-entry');E.userData.isHall=false;E.position.set(.27,0,1.58);E.rotation.y=-.342;
const L=group('yy-glazed-entry',E);box('yy-entry-glass',0,.05,.18,12.60,6.58,.22,'#576762',L);for(let i=-7;i<=7;i++)box('yy-glass-vertical',i*.88,.08,.32,.09,6.52,.09,'#a4a69b',L);for(let j=0;j<6;j++)box('yy-glass-horizontal',0,.34+j*1.14,.34,12.53,.09,.09,'#a4a69b',L);for(let x of [-2.7,2.7]){box('yy-entry-door-frame',x,.10,.39,2.08,2.60,.09,'#a1a19a',L);box('yy-entry-door-glass',x,.18,.45,1.91,2.41,.04,'#59655e',L);box('yy-entry-door-handle',x+.81,1.03,.49,.045,.40,.055,'#c6c7bb',L)}
for(const x of [-7.35,7.35]){box('yy-side-stone-pillar',x,0,1.15,1.93,7.60,1.80,stone,E);box('yy-black-plinth',x,0,1.20,2.02,.83,1.94,black,E);for(let y=.88;y<7.6;y+=.88)box('yy-pillar-tile-seam',x,y,2.064,1.90,.018,.018,'#888780',E)}box('yy-central-pillar',0,0,.66,.84,6.63,1.0,'#a89c8c',E);box('yy-central-pillar-foot',0,0,.69,.94,.19,1.12,'#777b75',E);
// Shallow arch opening made as a solid stone fascia, including triangular pediment above it.
const ar=new T.Shape();ar.moveTo(-8.3,5.48);for(let i=0;i<=40;i++){const x=-6.45+i*12.90/40,y=6.66-1.18*(x/6.45)**2;ar.lineTo(x,y)}ar.lineTo(8.3,5.48);ar.lineTo(8.30,8.00);ar.lineTo(6.35,8.00);ar.lineTo(0,10.05);ar.lineTo(-6.35,8.00);ar.lineTo(-8.30,8.00);ar.closePath();const archGeo=new T.ExtrudeGeometry(ar,{depth:.66,bevelEnabled:false});const arch=new T.Mesh(archGeo,mat(stone));arch.name='yy-stone-arch-fascia';arch.position.z=1.39;E.add(arch);
for(let i=0;i<=20;i++){let x=-6.4+i*.64,y=6.66-1.18*(x/6.45)**2;let o=box('yy-arch-voussoir',x,y-.06,2.04,.64,.09,.105,'#bdb8ad',E);o.rotation.z=-2*1.18*x/(6.45**2)}
for(const [a,b] of [[[-8.28,8.03],[-6.35,8.03]],[[-6.35,8.03],[0,10.07]],[[0,10.07],[6.35,8.03]],[[6.35,8.03],[8.28,8.03]]]){const w=Math.hypot(b[0]-a[0],b[1]-a[1]),o=box('yy-pediment-edge',(a[0]+b[0])/2,(a[1]+b[1])/2-.07,2.08,w,.14,.15,'#74756f',E);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])}
const R=group('yy-circular-window',E);let circle=new T.Mesh(new T.CircleGeometry(1.02,48),mat('#7297a5'));circle.position.set(0,8.38,2.09);R.add(circle);let rim=new T.Mesh(new T.TorusGeometry(1.03,.10,10,48),mat('#918c80'));rim.position.set(0,8.38,2.11);R.add(rim);box('yy-round-horizontal-mullion',0,8.34,2.18,1.91,.08,.08,'#505d5b',R);box('yy-round-vertical-mullion',0,7.43,2.18,.08,1.90,.08,'#505d5b',R);box('yy-dark-below-circle',0,6.98,2.21,.85,1.16,.25,'#454c50',R);
lettering('yy-public-name-left','城園花',-3.90,7.34,2.17,5.42,.80,'#6d7067',E);lettering('yy-public-name-right','甲大',3.90,7.34,2.17,4.08,.80,'#6d7067',E);
for(const y of [7.73,8.02]){box('yy-stone-horizontal-seam',-4.8,y,2.059,6.72,.018,.014,'#85857e',E);box('yy-stone-horizontal-seam',4.8,y,2.059,6.72,.018,.014,'#85857e',E)}for(const x of [-6.4,-5.2,-4,-2.8,2.8,4,5.2,6.4])box('yy-stone-vertical-seam',x,7.72,2.059,.018,.31,.014,'#85857e',E);
for(let x of [-6.8,-5.8,-4.8,-3.8,-2.8,-1.8,1.8,2.8,3.8,4.8,5.8,6.8]){let y=6.72-1.18*(Math.min(6.45,Math.abs(x))/6.45)**2;if(Math.abs(x)<6.45)box('yy-arch-grid-seam',x,y+.27,2.06,.014,.48,.014,'#86867d',E)}
box('yy-entrance-stone-platform',0,-.075,1.22,16.0,.16,3.15,'#999e98',E);let ramp=box('yy-public-entry-slope',-.3,-.08,3.28,13.7,.10,1.66,'#aaa99e',E);ramp.rotation.x=.08;
// Adjacent unrelated shop sign remaining frame. Historic 2016 imagery identifies food business, not church.
const D=group('yy-damaged-unrelated-sign-frame',E);D.userData.isHall=false;box('yy-damaged-sign-spine',-9.20,3.17,1.58,.11,5.0,.62,'#d0cbc1',D);for(const y of [3.19,5.43,8.10])box('yy-damaged-sign-horizontal-frame',-9.20,y,1.90,.13,.075,.54,'#8a7e70',D);box('yy-remnant-red-sheet',-9.20,3.20,1.88,.13,.43,.45,'#b38176',D);box('yy-left-shop-red-brown-canopy',-12.2,3.28,1.04,6.5,.15,1.76,'#815b55',D);for(let i=0;i<25;i++)box('yy-left-shop-roof-rib',-15.35+i*.26,3.42,1.04,.027,.029,1.76,'#b9b4a8',D);
if(context){const C=group('yy-street-context');C.userData.isHall=false;C.position.copy(E.position);C.rotation.y=E.rotation.y;box('yy-yuying-road-band',2.2,-.16,8.1,72,.12,8.5,'#818781',C);for(let i=0;i<10;i++)box('yy-pedestrian-crossing',-23.5,-.075,4.3+i*.79,3.6,.012,.30,'#eee9da',C)}
for(const {p,c,rows} of batches.values()){let im=new T.InstancedMesh(unitGeo,mat(c),rows.length),o=new T.Object3D();for(let i=0;i<rows.length;i++){let [x,y,z,w,h,d,a]=rows[i];o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,a,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.instanceMatrix.needsUpdate=true;im.computeBoundingBox();p.add(im)}
return {s,mats:[]} // no bright, whole 9F highlight; actual unit unverified
}
