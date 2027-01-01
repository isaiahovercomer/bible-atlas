import * as T from '../vendor/three/three.module.min.js';
// Taipei 31/56/91/92 shared hillside B1 public frontage; 2025 streetview.
export function taipeiThirtyone(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=14,D=8,F=D/2,H=3.7,ink='#bb312b',ivory='#e3dfd4',silver='#a6a8a4',pink='#ad827b',granite='#5f6867',blue='#35658e',green='#59764d';
s.userData={publicFrontageVerified:true,visibleLevels:1,registeredFloors:6,registeredBasements:3,documentedHallFloor:'B1-1',unitVerified:false,coLocatedHalls:[31,56,91,92],roofSurveyed:false,roofGardenVisible:true,footprintSurveyed:false,streetDate:'2025-01'};
const E=group('t31-public-b1-frontage');
E.userData.interiorVerified=false;
// Hillside frontage, not an invented model of the six-storey residential complex.
box('t31-b1-volume',0,0,-.37,W,H,D-.74,ivory,E);
box('t31-floor-slab',0,0,F+.53,W+.1,.13,1.25,'#a5aaa5',E);
box('t31-eave',0,3.0,F+.30,W+.3,.20,1.02,'#ceccc2',E);
box('t31-sign-backing',0,3.20,F+.82,W+.22,.52,.12,'#f4eee4',E);
box('t31-front-center-red',0,3.22,F+.90,5.68,.48,.045,ink,E);
letters('t31-left-scripture','神愛世人',-4.95,3.46,F+.91,4.03,.49,ink,E);
letters('t31-front-center-title','台北市召會第',-.58,3.56,F+.94,2.75,.25,'#fff9ec',E);
letters('t31-front-center-numbers','31、56、91、92',-.58,3.38,F+.94,2.75,.20,'#fff9ec',E);
letters('t31-front-center-suffix','聚會所',1.91,3.46,F+.94,1.48,.35,'#fff9ec',E);
letters('t31-right-scripture','耶穌是主',4.92,3.46,F+.91,4.05,.49,ink,E);
for(let i=0;i<13;i++)box('t31-panel-joint',-6.78+i*1.12,0,F+.015,.020,3.0,.026,'#b5b3a9',E);
for(let x of [-6.82,-3.10,5.60,6.80])box('t31-square-pier',x,0,F+.17,.39,3.06,.34,ivory,E);
for(let [x,w] of [[-6.8,.34],[-3.1,.38],[5.6,.4],[6.8,.4]])box('t31-granite-base',x,0,F+.35,w,.41,.03,granite,E);
let shutter=group('t31-left-shutter',E);
box('t31-metal-shutter',-5.04,.11,F+.10,3.28,2.76,.06,'#969a95',shutter);
for(let i=0;i<24;i++)box('t31-shutter-rib',-5.04,.13+i*.112,F+.15,3.22,.025,.035,'#656c68',shutter);
box('t31-black-mailbox',-3.03,1.22,F+.39,.28,.38,.14,'#303839',E);
let door=group('t31-glass-door',E);
box('t31-door-recess',-.65,.13,F+.08,3.72,2.75,.04,'#435959',door);
for(let [i,x] of [-1.52,.20].entries()){
 box('t31-glass-leaf',x,.16,F+.16,1.68,2.67,.05,'#829b99',door);
 box('t31-blue-band',x,1.02,F+.205,1.65,.37,.023,blue,door);
 for(let xx of [x-.84,x+.84])box('t31-metal-jamb',xx,.14,F+.22,.055,2.73,.06,silver,door);
 for(let y of [.15,1.02,1.40,2.82])box('t31-frame-horizontal',x,y,F+.22,1.70,.05,.07,silver,door);
 rod('t31-pull-handle',[x+(i?-0.65:.66),1.12,F+.29],[x+(i?-0.65:.66),1.85,F+.29],.033,'#d2d5ce',door);
 let em=emblem('t31-public-logo-approx',x,1.72,F+.22,.32,'#ecf0e8',door);em.userData.approximate=true;
}
const GB=group('t31-glass-brick-steps',E);
for(let row=0;row<7;row++){let start=1.25+Math.max(0,4-row)*.31;for(let col=0;col<Math.floor((5.32-start)/.30);col++){let x=start+.15+col*.30;box('t31-frosted-glass-brick',x,.45+row*.34,F+.12,.278,.313,.075,['#adc6be','#b2ceca','#a5bfb9'][(col+row)%3],GB);box('t31-glass-brick-highlight',x-.10,.49+row*.34,F+.164,.026,.230,.009,'#d1dfd8',GB)}}
box('t31-right-low-granite',3.35,0,F+.09,4.05,.43,.15,granite,E);
box('t31-right-pink-single-step',6.28,.00,F+.77,1.06,.19,.52,'#bc9692',E);
const sign=group('t31-double-sided-projecting-sign',E);sign.position.set(-6.66,2.94,F+1.77);sign.rotation.y=Math.PI/2;
box('t31-white-box-sign',0,0,0,1.32,1.10,.15,'#f4eee4',sign);
function face(q,d){box('t31-white-face-'+d,0,.025,.088,1.27,1.05,.025,'#f3eee3',q);letters('t31-name-'+d,'台北市召會',0,.88,.109,1.19,.26,ink,q);
 let n=group('t31-number-column-'+d,q);n.userData.text='31/56/91/92';for(let [i,t] of ['31','56','91','92'].entries())letters('t31-number-'+d+'-'+t,t,-.07,.68-i*.139,.111,.29,.134,ink,n);
 letters('t31-prefix-'+d,'第',-.42,.44,.111,.24,.29,ink,q);letters('t31-suffix-'+d,'聚會所',.38,.44,.111,.42,.57,ink,q,true)}
face(sign,'north');let rev=group('t31-reverse-face',sign);rev.rotation.y=Math.PI;face(rev,'south');
rod('t31-sign-bracket',[.61,.35,0],[1.64,.35,0],.045,'#686c66',sign);
const G=group('t31-roof-garden',s);G.userData.isHall=false;G.userData.approximateExtent=true;
box('t31-garden-earth',0,H-.065,-1.10,W,.18,D-2.0,'#717b60',G);
const R=group('t31-pink-retaining-wall',s);R.userData.isHall=false;
function pinkTile(n,x,y,z,w,h,d,p=R){let o=box(n,x,y,z,w,h,d,pink,p);if(typeof document!=='undefined'){const key='t31-pink'+w+'_'+h;if(!tiles.has(key)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#b29f92';g.fillRect(0,0,256,256);for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=['#b4867e','#b98e87','#ab817c'][(i*3+j)%3];g.fillRect(i*16+.6,j*16+.6,14.7,14.7)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.45,w/1.5),Math.max(.45,h/1.5));tiles.set(key,new T.MeshStandardMaterial({map:t,roughness:.9}));}o.material=tiles.get(key)}return o}
for(let i=0;i<9;i++){let a=i*Math.PI/18;let x=6.9+2.15*Math.sin(a),z=F-2.15+2.15*Math.cos(a);let o=pinkTile('t31-curved-pink-wall-segment',x,0,z,.48,H,.38);o.rotation.y=a;box('t31-rail-post',x,H,z,.065,.95,.065,'#89978c',R);if(i<8){let b=(i+1)*Math.PI/18;let nx=6.9+2.15*Math.sin(b),nz=F-2.15+2.15*Math.cos(b);for(let y of [H+.31,H+.88])rod('t31-round-wall-rail',[x,y,z],[nx,y,nz],.034,'#959d90',R)}}
pinkTile('t31-left-pink-garden-return',-7.18,0,-.12,.24,H,D-1.0);
box('t31-red-warning-light',-7.16,2.58,F+.1,.16,.16,.13,'#b82729',R);
for(let x of [-6,-3,0,3,6]){box('t31-garden-railing-post',x,H-.03,F-.13,.055,.72,.055,'#89978c',G);if(x<6)for(let y of [H+.26,H+.65])rod('t31-garden-railing',[x,y,F-.13],[x+3,y,F-.13],.025,'#89978c',G)}
function tree(x,z,h,seed){rod('t31-tree-trunk',[x,H,z],[x+.05,H+h*.7,z],.13,'#786553',G);for(let i=0;i<8;i++){let a=i*2.399+seed;let o=new T.Mesh(new T.IcosahedronGeometry(1,1),mat(['#4e7042','#668250','#58774a'][(i+seed)%3]));o.scale.set(h*.29,h*.24,h*.28);o.position.set(x+Math.cos(a)*h*.22,H+h*.65+Math.sin(i)*h*.15,z+Math.sin(a)*h*.20);o.name='t31-garden-tree-canopy';G.add(o)}}
for(let [x,z,h,i] of [[-4,-1,4.2,1],[1,-2.0,4.6,2],[5,-.4,4.0,3]])tree(x,z,h,i);
const C=group('t31-neighbor-context');C.visible=context;C.userData.isHall=false;
const A=group('t31-shared-downhill-ramp',C);A.userData.isHall=false;A.userData.exclusiveAccessVerified=false;
let slope=box('t31-downhill-driveway',-9.28,-.53,1.42,3.62,.16,9.5,'#90948d',A);slope.rotation.x=-.12;
for(let side of [-1,1])for(let i=0;i<8;i++){let z=5.25-i*1.10;let y=-.04-i*.11;let o=pinkTile('t31-ramp-sidewall',-9.28+side*1.84,y,z,.25,Math.max(.35,1.0+i*.07),1.16,A);}
box('t31-public-road',0,-.18,F+3.04,26,.15,5.0,'#848b89',C);
box('t31-road-edge',0,-.05,F+1.10,24,.027,.10,'#dddcd1',C);
return {s,w:18.5,d:10,h:4.35,footprint:[W,D]};
}
