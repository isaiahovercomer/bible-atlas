import * as T from '../vendor/three/three.module.min.js';
// Taipei 51: two-sided lower projecting sign in shared 8/10 frontage.
export function taipeiFiftyone(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "BTM Kai","DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=13.8,D=13,F=D/2,H=20.7,iv='#d3cfc0',peach='#c3a58b',silver='#b5b7b1',grn='#6b927e',black='#4a4c48';
s.userData={sharedHost:true,hallFloor:2,registeredFloors:null,visibleLevels:7,upperLevelEstimate:true,publicFrontageVerified:true,publicEntranceVerified:true,unitVerified:false,interiorVerified:false,noVerifiedRoofSign:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-04',officialDoor:8,mapDoor:10};
const Host=group('t51-shared-host');Host.userData.isHall=false;
function tiled(n,x,y,z,w,h,d,c,p=Host){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#a49d8d';g.fillRect(0,0,256,256);for(let j=0;j<32;j++)for(let i=-1;i<19;i++){g.fillStyle=c===peach?['#c7ab94','#c1a38a','#c9ae98'][(i+j+40)%3]:['#c9c3b5','#d2cbbe','#d4cabe'][(i+2*j+80)%3];g.fillRect(i*15+(j%2)*7.5+.3,j*8+.4,14.25,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/2.6,h/2.5);o.material=new T.MeshStandardMaterial({map:t,roughness:.92})}return o}
tiled('t51-cream-brick-host',0,0,0,W,H,D,iv);
const Front=group('t51-evidence-front',Host);Front.position.z=F+.04;
const St=group('t51-peach-stair-piers',Front);for(let x of [-6.15,6.45]){tiled('t51-peach-stair-tile',x,0,.13,1.43,H,.31,peach,St);for(let side of [-1,1])box('t51-stair-long-cream-rib',x+side*.49,0,.33,.11,H,.25,'#d5cbbb',St);for(let i=1;i<7;i++){let y=i*2.94+.47;box('t51-stair-dark-window',x,y,.32,.67,1.46,.09,'#65716c',St);for(let k=0;k<5;k++)rod('t51-stair-diagonal-wire',[x-.30+k*.12,y,.40],[x-.30+k*.12+.12,y+1.46,.40],.012,black,St)}}
function glassBay(n,x,y,w,h,depth,p=Front){let q=group(n,p);box('t51-glass-deep-frame',x,y,.09,w,h,.10,'#646e67',q);for(let i=0;i<Math.ceil(w/.71);i++){let nn=Math.ceil(w/.71),xx=x-w/2+(i+.5)*w/nn;box('t51-varied-window-pane',xx,y+.06,depth,w/nn-.06,h-.12,.06,['#73827f','#a1ada5','#879b98','#6d7c7a'][i%4],q);box('t51-aluminum-mullion',xx-w/nn/2+.018,y,depth+.06,.035,h,.045,silver,q)}for(let yy of [y,y+h-.045])box('t51-glass-band-horizontal',x,yy,depth+.06,w,.05,.05,silver,q);return q}
function cage(n,x,y,w,h,d,diamond,green,p=Front){let q=group(n,p),ink=green?'#88a794':'#c1c3b9';glassBay('t51-windows-behind-cage',x,y,w-.07,h-.09,.09,q);box('t51-window-cage-bottom',x,y-.13,d*.52,w,.09,d,green?'#708c7d':'#9ba39a',q);box('t51-window-cage-cap',x,y+h,d*.52,w,.08,d,green?'#6e9c88':'#a8ada2',q);for(let i=0;i<=Math.ceil(w/.6);i++){let xx=x-w/2+i*w/Math.ceil(w/.6);box('t51-cage-upright',xx,y,d,.045,h,.045,ink,q);if(i%2===0)rod('t51-triangular-support',[xx,y-.48,.08],[xx,y-.02,d],.023,'#8d9188',q)}
 for(let yy of [y,y+h-.03])box('t51-cage-top-bottom',x,yy,d,w,.055,.055,ink,q);
 if(diamond){for(let k=-15;k<Math.ceil(w/.19)+15;k++)for(let sign of [-1,1]){let a=x-w/2+k*.19,b=a+sign*h;let lo=x-w/2,hi=x+w/2,ta=Math.max(0,Math.min((lo-a)/(b-a),(hi-a)/(b-a))),tb=Math.min(1,Math.max((lo-a)/(b-a),(hi-a)/(b-a)));if(tb>ta)rod('t51-diamond-wire',[a+(b-a)*ta,y+h*ta,d+.015],[a+(b-a)*tb,y+h*tb,d+.015],.008,ink,q)}}else for(let j=1;j<Math.floor(h/.17);j++)box('t51-horizontal-security-bars',x,y+j*.17,d,w,.022,.028,ink,q);return q}
const Second=cage('t51-diamond-second-floor',.18,3.78,11.35,2.1,1.04,true,false);box('t51-second-green-top',.17,5.87,.52,11.4,.09,1.06,grn,Second);
function ac(x,y,p=Front){box('t51-white-ac-unit',x,y,.38,1.03,.74,.58,'#d7d7d2',p);box('t51-ac-dark-vent',x,y+.13,.687,.66,.48,.022,'#686b65',p);for(let k=0;k<8;k++)box('t51-ac-vent-line',x,y+.14+k*.062,.706,.65,.014,.02,silver,p);}
for(let x of [-3.05,.95,4.56])ac(x,2.99);
cage('t51-third-left-green-cage',-2.65,6.75,5.62,1.98,1.05,false,true);glassBay('t51-third-right-projecting-glass',3.05,6.83,5.55,1.92,.72);
glassBay('t51-fourth-left-flat-glass',-2.65,9.78,5.62,1.78,.15);cage('t51-fourth-right-white-cage',3.05,9.7,5.55,1.93,.99,false,false);
glassBay('t51-fifth-left-projecting-dark-window',-2.65,12.72,5.62,1.83,.93);cage('t51-fifth-right-green-awning',3.05,12.68,5.55,1.99,1.11,false,true);
cage('t51-sixth-left-green-upper-cage',-2.65,15.66,5.62,1.81,.76,false,true);glassBay('t51-sixth-right-window',3.05,15.69,5.55,1.85,.72);
glassBay('t51-upper-left-window-estimate',-2.65,18.59,5.62,1.34,.20);cage('t51-upper-right-railing-estimate',3.05,18.38,5.55,1.43,.74,false,false);
const G=group('t51-ground-separate-public-front',Front);G.userData.isHall=false;
const Entry=group('t51-shared-stair-entry',G);
tiled('t51-brown-entrance-portal',-6.0,.02,.31,2.09,2.84,.40,peach,Entry);
box('t51-shared-stair-glass-door',-5.92,.11,.56,1.50,2.37,.07,'#676f6d',Entry);
for(let k=0;k<7;k++)box('t51-stair-door-vertical-grid',-6.63+k*.23,.16,.625,.025,2.2,.025,silver,Entry);for(let k=0;k<10;k++)box('t51-stair-door-horizontal-grid',-5.95,.26+k*.22,.629,1.43,.021,.02,silver,Entry);
box('t51-shared-door-left-mailbox-column',-6.73,.15,.65,.39,2.13,.10,black,Entry);for(let k=0;k<8;k++)box('t51-mailboxes',-6.73,.28+k*.23,.72,.32,.13,.035,'#a0b1a7',Entry);
const Co=group('t51-independent-ground-company',G);Co.userData.isHall=false;
box('t51-ground-company-gray-wall',-2.9,.02,.12,3.90,2.83,.32,'#b7b7ae',Co);
box('t51-company-double-glass-door',-3.96,.11,.41,1.60,2.35,.07,'#80938b',Co);
for(let k=0;k<7;k++)box('t51-company-door-vertical-grid',-4.69+k*.245,.16,.46,.026,2.20,.027,silver,Co);for(let k=0;k<10;k++)box('t51-company-door-horizontal-grid',-3.96,.25+k*.22,.47,1.48,.025,.026,silver,Co);
box('t51-company-plain-white-nameplate',-2.39,1.78,.40,.74,.43,.06,'#deddd5',Co);
box('t51-company-separate-window',.15,.35,.28,1.72,2.17,.10,'#68726a',Co);
for(let j=0;j<10;j++)box('t51-company-window-bars',-.62+j*.173,.40,.38,.024,2.05,.03,silver,Co);
ac(-1.13,1.18,Co);ac(-1.22,2.17,Co);
box('t51-long-gray-ground-canopy',.21,2.82,.7,11.8,.13,1.40,'#8f918a',G);box('t51-adjacent-gray-shutter',4.35,.10,.34,3.53,2.64,.10,'#989a94',G);
const Sg=group('t51-two-faced-projecting-sign',Front);Sg.position.set(-5.65,0,1.62);
box('t51-sign-metal-shell',0,3.05,.02,.18,3.18,1.20,'#969e9c',Sg);for(let side of [-1,1]){box('t51-sign-bracket',0,3.30+side*.15,-.74,.18,.13,1.80,'#545854',Sg)}
function signFace(p,side,red,ink,main,name,lower=true){let q=group(name+'-plane',p);q.position.x=side*.105;q.rotation.y=side*Math.PI/2;box(name+'-background',0,3.05,.00,1.02,3.18,.023,'#d3d0c0',q);box(name+'-red-field',0,3.59,.021,.95,2.63,.025,red,q);letters(name,main,0,4.91,.041,.84,2.43,ink,q,true);if(lower){letters(name+'-church','台北市召會',0,3.42,.043,.89,.17,side<0?'#c09f92':'#a04f49',q);letters(name+'-hall','第五十一聚會所',0,3.19,.043,.91,.15,side<0?'#c09f92':'#a04f49',q)}return q}
signFace(Sg,1,'#ad5558','#d9d1b5','耶穌是主','t51-west-scripture');const east=signFace(Sg,-1,'#bd9b88','#c8b797','神愛世人','t51-east-faded-scripture');
const hist=group('t51-historical');hist.position.copy(Sg.position);hist.position.z+=F+.04;hist.visible=false;signFace(hist,-1,'#a5333b','#e7e0cd','神愛世人','t51-historical-east-bright-scripture');
let planted=group('t51-public-raised-planter',G);box('t51-planter-brick-curb',1.60,.02,1.45,7.6,.32,1.27,'#a17561',planted);box('t51-planter-dark-soil',1.6,.35,1.45,7.43,.06,1.11,'#63594b',planted);if(context)for(let i=0;i<23;i++){let a=new T.Mesh(new T.IcosahedronGeometry(.24+(i%3)*.08,1),mat(['#726f3e','#944a48','#54764b','#a78348'][i%4]));a.scale.set(.85,1.8,.72);a.position.set(-1.9+i*.31,.72+(i%4)*.08,1.45+(i%3-1)*.26);planted.add(a)}
const roof=group('t51-roof-no-scripture',Host);box('t51-shared-flat-roof',0,H-.14,0,W,.14,D,'#a49e91',roof);for(let x of [-W/2+.1,W/2-.1])box('t51-roof-side-parapet',x,H,0,.20,.35,D,'#aca89d',roof);box('t51-roof-front-parapet',0,H,F-.1,W,.35,.20,'#b0ab9f',roof);
const N=group('t51-neighbor-context');N.userData.isHall=false;if(context){box('t51-left-neighbor',-10.6,0,-.35,7.2,20.15,12.6,'#c4bcae',N);box('t51-right-neighbor',10.3,0,-.18,6.5,20.35,12.4,'#c5bdaf',N);box('t51-tiled-pavement',0,-.12,F+1.58,21.5,.12,3.1,'#b6b8b4',N);for(let x=-10;x<=10;x+=.7)box('t51-paving-grid',x,-.002,F+1.58,.018,.006,3.08,'#858a87',N)}N.visible=false;
return {s}}
