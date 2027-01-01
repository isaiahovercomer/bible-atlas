import * as T from '../vendor/three/three.module.min.js';
// Taipei 33 / 58 / 93 / 94 shared Xinglong 300 and side entrance, 2025 verified.
export function taipeiThirtythree(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=32.5,D=14.4,F=D/2,H=30.7,rose='#aa9993',pink='#b6a29a',dark='#555950',glassGray='#7d9495',green='#629083',silver='#a8aaa2',redInk='#b73b34',ivory='#efeeeb';
s.userData={publicFrontageVerified:true,coLocatedHalls:[33,58,93,94],documentedHallFloor:1,observedAdditionalDownstairs:true,documentedHostFloors:10,registeredHostFloors:null,unitVerified:false,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-01 / 2025-04 / 2017'};
const root=group('t33-site');root.position.x=context?0:-8.6;root.position.z=context?0:-6.0;root.userData.mapOffsetApproximate=true;
const P=group('t33-shared-host',root);P.userData.isHall=false;
function tilewall(n,x,y,z,w,h,d,p=P,c=rose){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let key='t33'+c+w+'x'+h+'x'+d;if(!tiles.has(key)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#8e817b';g.fillRect(0,0,256,256);for(let i=0;i<28;i++)for(let j=0;j<28;j++){g.fillStyle=(c===pink?['#c1b1a8','#b9a8a1','#b9a9a1']:['#aa9993','#b09f98','#a69590'])[(i*3+j)%3];g.fillRect(i*256/28+.43,j*256/28+.43,256/28-.90,256/28-.9)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(1,Math.max(w,d)/2.5),Math.max(1,h/2.5));tiles.set(key,new T.MeshStandardMaterial({map:t,roughness:.88}));}o.material=tiles.get(key)}return o}
function pane(n,x,y,z,w,h,p=P,cols=3,rows=1,c=glassGray){let q=group(n,p);box('t33-window-glazing',x,y,z,w,h,.06,c,q);for(let i=0;i<=cols;i++)box('t33-silver-window-jamb',x-w/2+i*w/cols,y,z+.046,.046,h,.045,silver,q);for(let i=0;i<=rows;i++)box('t33-silver-window-crossbar',x,y+i*h/rows,z+.048,w,.043,.035,silver,q);return q}
tilewall('t33-south-host-block',-8.34,0,-.5,15.65,H, D-1.0);
tilewall('t33-north-host-block',8.28,0,0,15.87,H-.65,D);
const Shaft=group('t33-dark-glazed-vertical-shaft',P);tilewall('t33-shaft-core',-.22,0,-.3,2.60,H+.10,D-1.3,Shaft);
pane('t33-tall-dark-shaft-glazing',-.22,3.1,F-.07,2.18,H-3.25,Shaft,3,23,'#4d6469');
for(let i=0;i<9;i++){let y=3.47+i*2.91;for(let [x,w] of [[-11.8,6.3],[-5.45,4.2],[4.25,5.7],[11.7,3.6]]){let q=group('t33-projecting-enclosed-bay',P);tilewall('t33-pink-tiled-balcony-band',x,y,F+.29,w,1.02,.58,q);pane('t33-enclosed-window-row',x,y+1.05,F+.56,w-.14,1.41,q,Math.ceil(w/1.27),1,(i%4===1?'#9ea7a2':glassGray));if((i+(x>0?1:0))%3===0){for(let k=0;k<Math.floor(w/.19);k++)box('t33-balcony-grille',x-w/2+.10+k*.19,y+1.07,F+.64,.024,1.39,.028,'#92988e',q);for(let yy of [y+1.10,y+1.66,y+2.43])box('t33-balcony-grille-horizontal',x,yy,F+.65,w-.11,.035,.028,'#92988e',q)}else if(i%2===1)box('t33-balcony-frosted-lower',x,y+1.09,F+.62,w-.14,.33,.022,'#b5b8b1',q)}
 for(let x of [-2.18,8.8,14.85]){pane('t33-individual-narrow-window',x,y+1.06,F+.03,1.22,1.33,P,1,1,'#84999a');if((i+(x>0?1:0))%2===0)box('t33-outdoor-ac-unit',x+.51,y+.93,F+.28,.65,.58,.47,'#b3b1a6',P)}
}
for(let x of [-15.8,-1.65,1.4,15.86])tilewall('t33-projecting-vertical-pier',x,0,F+.19,.36,H-.12,.45,P);
for(let side of [-1,1]){let q=group('t33-host-side-context',P);q.position.set(side*W/2-.02,0,-.1);q.rotation.y=side*Math.PI/2;for(let i=0;i<9;i++){let y=3.48+i*2.91;for(let x of [-2.5,2.8]){tilewall('t33-side-enclosed-bay-band',x,y,.20,4.4,.93,.40,q);pane('t33-side-window',x,y+1.01,.40,4.2,1.34,q,4,1);if(i%3===0)for(let j=0;j<20;j++)box('t33-side-security-bar',x-2.00+j*.21,y+1.01,.48,.025,1.30,.025,'#919990',q)}}}
let back=group('t33-west-observed-host-rear',P);back.position.set(0,0,-D/2-.02);back.rotation.y=Math.PI;
for(let i=0;i<9;i++){let y=3.5+i*2.91;for(let x of [-12.1,-5.7,5.3,11.9]){tilewall('t33-back-pink-bay',x,y,.24,4.88,.88,.46,back);pane('t33-back-enclosed-window',x,y+.92,.46,4.65,1.38,back,4,1,'#92a19c');if(i%3===0){for(let j=0;j<21;j++)box('t33-back-security-grille',x-2.28+j*.227,y+.92,.55,.025,1.39,.023,'#90978d',back)}}}
const roof=group('t33-roof-deck',P);roof.userData.approximateExtent=true;
for(let [x,w,yy] of [[-8.34,15.65,H],[8.28,15.87,H-.65]]){box('t33-flat-gray-roof',x,yy-.02,-.25,w,.14,D-.3,'#878986',roof);for(let xx of [x-w/2,x+w/2])box('t33-roof-parapet',xx,yy,-.25,.21,.42,D-.3,rose,roof);for(let z of [-F+.2,F-.2])box('t33-roof-parapet',x,yy,z,w,.42,.2,rose,roof)}
tilewall('t33-south-roof-service-volume',-8.3,H,-2.7,7.0,2.1,5.0,roof);
box('t33-roof-cylindrical-tank-base',-10.35,H+2.10,-2.4,1.7,.18,1.7,'#c2c4bc',roof);let tank=new T.Mesh(new T.CylinderGeometry(.72,.72,1.14,22),mat('#c7cbc4'));tank.position.set(-10.35,H+2.83,-2.4);tank.name='t33-observed-roof-water-tank';roof.add(tank);
// Main street 300: distinct shop-front, no inferred hall interior.
const E=group('t33-main-300-front',root),X=5.55,Z=F+.17;
tilewall('t33-main-door-left-pier',X-2.55,0,Z,.40,3.62,.28,E);
tilewall('t33-main-door-right-pier',X+2.55,0,Z,.40,3.62,.28,E);
box('t33-door-dark-recess',X,.04,Z+.03,4.94,2.86,.12,'#52635f',E);
let gate=group('t33-main-grille',E);for(let i=0;i<4;i++){let x=X-1.82+i*1.22;box('t33-glass-leaf',x,.10,Z+.11,1.18,2.52,.06,'#75888b',gate);box('t33-frosted-curtain-panel',x,.16,Z+.148,1.13,2.02,.02,'#9daaa7',gate);for(let j=0;j<6;j++)box('t33-metal-security-vertical',x-.54+j*.21,.12,Z+.185,.042,2.56,.046,silver,gate);for(let y of [.12,.46,1.22,1.96,2.68])box('t33-metal-security-horizontal',x,y,Z+.20,1.19,.046,.036,silver,gate);for(let xx of [x-.59,x+.59])box('t33-door-metal-jamb',xx,.10,Z+.21,.054,2.60,.055,silver,gate);for(let yy of [1.1,1.70]){let o=new T.Mesh(new T.TorusGeometry(.12,.015,7,20),mat(silver));o.position.set(x,yy,Z+.223);o.name='t33-grille-decoration';gate.add(o)}}
let sh=group('t33-main-raised-metal-shutter',E);box('t33-raised-silver-shutter',X,2.65,Z+.08,4.95,.48,.10,'#a7aaa0',sh);for(let i=0;i<5;i++)box('t33-shutter-rib',X,2.67+i*.091,Z+.146,4.90,.026,.026,'#767a73',sh);
box('t33-led-dark-panel',X,3.15,Z+.13,4.92,.26,.08,'#253635',E);for(let i=0;i<24;i++)for(let j=0;j<3;j++)if((i*3+j)%4===0||j===1)box('t33-abstract-led-pixel',X-2.26+i*.191,3.20+j*.056,Z+.18,.087,.025,.01,i<17?'#5c9c53':'#b6a15b',E);
function numberSign(q,suffix,x,y,z,w,h){box('t33-white-sign-shell-'+suffix,x,y,z,w,h,.15,'#d8dbd8',q);box('t33-white-sign-face-'+suffix,x,y+.027,z+.09,w-.07,h-.055,.025,ivory,q);letters('t33-sign-name-'+suffix,'台北市召會第',x-w*.19,y+h*.51,z+.108,w*.53,h*.57,redInk,q);let nums=group('t33-sign-number-'+suffix,q);nums.userData.text='33/58/93/94';for(let [i,n] of ['33','58','93','94'].entries())letters('t33-sign-'+suffix+'-'+n,n,x+w*.13,y+h*(.83-i*.20),z+.112,w*.083,h*.18,redInk,nums);letters('t33-sign-suffix-'+suffix,'聚會所',x+w*.33,y+h*.51,z+.11,w*.31,h*.64,redInk,q)}
let mainSign=group('t33-front-four-number-sign',E);numberSign(mainSign,'main',X,3.43,Z+.84,5.10,1.10);
box('t33-blue-address-plaque',X-2.52,2.31,Z+.205,.40,.24,.035,'#3f6d9d',E);letters('t33-blue-300-plate','300',X-2.52,2.43,Z+.231,.34,.185,'#f1eee5',E);
box('t33-main-front-threshold',X,0,Z+.36,4.99,.12,.58,'#a1a39b',E);
// Street corner at 304 lane, separate public B1 stair access; current signage on both canopy fascias.
const A=group('t33-side-304-entry',root),SX=-21.65,AZ=F-.2;
A.userData.observedDescent=true;A.userData.interiorVerified=false;
let footprint=group('t33-side-outer-steps',A);
tilewall('t33-terrace-left-planter-pink',SX-3.03,0,AZ+.30,.45,.71,6.9,footprint,pink);tilewall('t33-terrace-right-planter-pink',SX+3.03,0,AZ+.30,.45,.71,6.9,footprint,pink);
for(let i=0;i<3;i++)tilewall('t33-front-up-step',SX,i*.15,AZ+3.7-i*.34,6.25,.15,.38,footprint,pink);
tilewall('t33-front-upper-landing',SX,.30,AZ+2.04,6.15,.15,2.65,footprint,pink);
tilewall('t33-stair-left-low-wall',SX-2.52,-1.50,AZ-.46,.31,1.95,4.5,footprint,pink);tilewall('t33-stair-right-low-wall',SX+.02,-1.50,AZ-.46,.31,1.95,4.5,footprint,pink);
tilewall('t33-right-poster-floor',SX+1.7,.30,AZ-.27,2.75,.16,4.62,footprint,pink);
let down=group('t33-stair-down',A);down.userData.depthApproximate=true;
for(let i=0;i<10;i++){let y=.29-i*.18;tilewall('t33-descending-step',SX-1.26,-1.65,AZ+.77-i*.33,2.20,y+1.65,.34,down,pink)}
box('t33-dark-stairwell-end',SX-1.26,-1.55,AZ-2.69,2.30,.28,.14,'#4f665e',down);
let rails=group('t33-side-stainless-rail',A);
for(let x of [SX-2.49,SX+.00]){for(let j=0;j<4;j++){let y=.42-j*.55,z=AZ+1.00-j*.96;rod('t33-stair-rail-post',[x,y,z],[x,y+.94,z],.035,silver,rails);let knob=new T.Mesh(new T.SphereGeometry(.066,10,7),mat('#c4c8bf'));knob.position.set(x,y+.94,z);rails.add(knob)}rod('t33-descending-railing',[x,1.36,AZ+1.0],[x,-.29,AZ-1.88],.038,silver,rails)}
for(let x of [SX-3.03,SX+3.03]){for(let i=0;i<19;i++)box('t33-side-planter-rail-vertical',x,.72,AZ-2.67+i*.31,.042,.76,.045,'#838e84',rails);for(let y of [.72,1.45])rod('t33-planter-rail-horizontal',[x,y,AZ-2.7],[x,y,AZ+3.0],.030,'#8c9690',rails)}
let canopy=group('t33-side-green-arched-roof',A);
for(let i=0;i<12;i++){let z=AZ-2.73+i*.5;let x=SX;let y=2.70+.37*Math.sin(i/11*Math.PI);let o=box('t33-green-curved-roof-strip',x,y,z,6.30,.082,.54,'#83b6a4',canopy);o.rotation.x=-.18*Math.cos(i/11*Math.PI);for(let k=0;k<4;k++)box('t33-roof-grid-crossmember',SX-2.7+k*1.8,y-.07,z,.048,.035,.54,'#799085',canopy)}
for(let x of [SX-3.0,SX,SX+3.0])for(let z of [AZ-2.7,AZ+2.7])rod('t33-green-roof-metal-column',[x,.39,z],[x,2.75,z],.047,'#a2b1a5',canopy);
box('t33-green-front-fascia',SX,2.66,AZ+2.83,6.35,.18,.29,green,canopy);
box('t33-green-back-fascia',SX,2.66,AZ-2.85,6.35,.18,.29,green,canopy);
numberSign(canopy,'canopy',SX,2.89,AZ+2.91,6.40,.83);
let rev=group('t33-canopy-reverse-board',canopy);rev.position.set(SX,2.86,AZ-2.96);rev.rotation.y=Math.PI;
box('t33-scripture-board-shell',0,0,0,6.46,.90,.15,'#dededb',rev);box('t33-scripture-white-field',0,.02,.087,6.38,.86,.025,ivory,rev);letters('t33-canopy-reverse-scripture','神愛世人・耶穌是主',0,.46,.109,6.10,.66,redInk,rev);
box('t33-canopy-partial-green-glass-wall',SX+1.5,.46,AZ-1.96,2.70,2.13,.06,'#75a49a',A);for(let x of [SX+.13,SX+1.50,SX+2.86])box('t33-side-screen-mullion',x,.46,AZ-1.91,.055,2.13,.06,silver,A);
box('t33-abstract-blue-green-display',SX+1.5,.72,AZ-1.89,2.50,1.72,.025,'#4b7774',A);letters('t33-historic-display-scripture','凡呼求主名的，就必得救',SX+1.5,2.26,AZ-1.864,2.38,.19,'#cbbd80',A);
for(let x of [SX-3.02,SX+3.02])for(let i=0;i<9;i++){let o=new T.Mesh(new T.IcosahedronGeometry(.22,1),mat('#718e53'));o.position.set(x,.81,AZ-2.3+i*.60);o.scale.set(.92,.8,1.4);o.name='t33-planter-greenery';A.add(o)}
const C=group('t33-neighbor-context',root);C.userData.isHall=false;C.visible=context;
let shops=group('t33-independent-shops-and-lobby',C);shops.userData.isHall=false;
for(let [x,w,c] of [[-12.8,5.3,'#8d785e'],[-6.9,5.3,'#9f887f'],[12.15,6.5,'#668fa7']]){box('t33-separate-shop-dark-facade',x,.05,F+.11,w,3.30,.08,'#536762',shops);pane('t33-shop-display',x,.13,F+.18,w-.22,2.5,shops,4,2,'#698884');box('t33-shop-awning',x,2.70,F+.60,w,.13,1.06,c,shops);tilewall('t33-shop-pier',x-w/2,0,F+.22,.30,3.5,.28,shops);}
pane('t33-shared-glass-lobby',-.25,.12,F-.18,2.37,2.84,shops,2,2,'#738986');
const garage=group('t33-unknown-adjoining-shutter',C);garage.userData.isHall=false;garage.userData.functionVerified=false;
box('t33-adjoining-light-green-shutter',SX+5.22,.06,AZ-1.98,3.15,2.64,.10,'#b1bc9e',garage);for(let i=0;i<24;i++)box('t33-adjoining-shutter-rib',SX+5.22,.08+i*.108,AZ-2.04,3.12,.027,.027,'#838f7e',garage);for(let i=0;i<8;i++){let o=box('t33-adjoining-red-arched-roof',SX+5.22,2.84+.20*Math.sin(i/7*Math.PI),AZ-2.0+i*.28,3.44,.075,.30,'#a45f55',garage);o.rotation.x=-.17*Math.cos(i/7*Math.PI)}
box('t33-main-sidewalk',-1.5,-.13,F+2.2,W+5,.12,4.3,'#b5a79d',C);box('t33-main-road',0,-.22,F+6.0,W+24,.15,4.7,'#8a8e8b',C);box('t33-lane-bend',SX-4.16,-.17,0,4.1,.12,D+12,'#8d918b',C);box('t33-side-court-context',SX,-.11,AZ+3.4,7.1,.12,2.0,'#aea29a',C);
return {s,w:W,d:D,h:H+3.5,footprint:[W,D]};
}
