import * as T from '../vendor/three/three.module.min.js';
// Taipei 52: verified two faces, 2F horizontal signs, adjacent bank and shared entrance.
export function taipeiFiftytwo(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "BTM Kai","DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=18.0,D=15.2,F=D/2,H=24.2,white52='#e9e7dd',silver52='#c3c6c1',blue52='#44798d',dark52='#263e48',red52='#b7413d',green52='#4ea784';s.userData={sharedHost:true,hallFloor:2,hallUnit:'2樓之1',registeredFloors:7,visibleLevels:7,basementFloors:2,publicFrontageVerified:true,publicEntranceVerified:true,unitVerified:true,interiorVerified:false,parkingDrivewayVerified:false,roofSurveyed:false,footprintSurveyed:false,noVerifiedRoofSign:true,streetDate:'2025-05'};
const Hst=group('t52-shared-host');Hst.userData.isHall=false;
box('t52-base-wide-podium',0,0,0,W,9.15,D,'#c3c3b8',Hst);
box('t52-upper-main-tower',1.45,9.15,-.29,W-2.9,H-9.15,D-1.15,white52,Hst);
box('t52-upper-left-setback-wing',-7.48,9.15,-1.22,2.98,11.45,D-2.64,'#c4c5bb',Hst);
const Front=group('t52-front-elevation',Hst);Front.position.z=F+.04;
function glazing52(n,x,y,z,w,h,p=Front){let q=group(n,p);box('t52-glass-back',x,y,z-.07,w,h,.13,dark52,q);const num=Math.max(2,Math.ceil(w/1.25));for(let i=0;i<num;i++){let xx=x-w/2+(i+.5)*w/num;box('t52-blue-reflection-panel',xx,y+.065,z,w/num-.04,h-.125,.055,['#547a8a','#426a7d','#69909d','#4c8297','#749d9d'][i%5],q);box('t52-silver-window-seam',xx-w/num/2+.015,y,z+.043,.038,h,.055,'#b9c6c7',q);if(i===num-2){box('t52-pale-green-curtain',xx,y+.12,z+.037,w/num-.11,h-.22,.015,'#86b1aa',q)}}for(let yy of [y,y+h-.045])box('t52-window-edge',x,yy,z+.04,w,.05,.05,silver52,q);return q}
function panels(n,x,y,z,w,h,p=Front){let q=group(n,p);box('t52-white-silver-cladding',x,y,z,w,h,.14,white52,q);let count=Math.ceil(w/2.10);for(let i=1;i<count;i++)box('t52-fascia-seam',x-w/2+i*w/count,y,z+.076,.025,h,.011,'#b6b7b5',q);return q}
for(let f=3;f<=7;f++){let y=8.82+(f-3)*3.03;let l=f<=6?-6.95:-4.7,w=f<=6?15.9:12.8,c=l+w/2;panels('t52-aluminum-floor-belt-'+f,c,y,-.52,w,.84);glazing52('t52-upper-horizontal-window-'+f,c,y+.84,-.49,w,1.71);panels('t52-upper-white-window-head-'+f,c,y+2.55,-.50,w,.43)}
const Roof=group('t52-upper-stepped-roof',Hst);Roof.userData.isHall=false;box('t52-flat-roof-high',1.47,H-.18,-.3,W-2.96,.20,D-1.13,'#a6a8a4',Roof);box('t52-high-front-parapet',1.47,H-.05,F-.65,W-2.95,.50,.26,white52,Roof);box('t52-high-side-parapet',8.85,H-.05,-.3,.20,.50,D-1.13,white52,Roof);box('t52-recessed-left-roof',-7.5,20.4,-1.25,2.95,.25,D-2.64,'#838c8c',Roof);for(let x of [-8.82,-6.1])box('t52-recessed-roof-metal-edge',x,20.65,-1.22,.13,.85,D-2.60,'#6e7e80',Roof);
const Second=group('t52-hall-visible-second-facade',Front);Second.userData.isHallFrontage=true;
glazing52('t52-blue-glass-second-floor',-.70,4.85,.32,16.55,2.02,Second);
box('t52-second-lower-balcony-base',-.70,4.54,.69,16.6,.23,1.25,'#b0b6ad',Second);
for(let i=0;i<27;i++){let x=-8.9+i*.63;box('t52-white-balcony-post',x,4.77,1.18,.045,.53,.05,white52,Second)}
box('t52-white-railing-top',-.7,5.29,1.18,16.60,.055,.055,white52,Second);
for(let i=-4;i<74;i++)for(let side of [-1,1]){let a=-8.98+i*.231,b=a+side*.47,lo=-8.97,hi=7.57,ta=Math.max(0,Math.min((lo-a)/(b-a),(hi-a)/(b-a))),tb=Math.min(1,Math.max((lo-a)/(b-a),(hi-a)/(b-a)));if(tb>ta)rod('t52-wire-lattice',[a+(b-a)*ta,4.79+.47*ta,1.21],[a+(b-a)*tb,4.79+.47*tb,1.21],.008,white52,Second)}
const Sign=group('t52-horizontal-scripture-sign',Second);
box('t52-horizontal-white-red-banner',-.74,6.82,1.13,16.75,1.06,.30,'#e9e6e1',Sign);
letters('t52-front-scripture','神愛世人',-5.30,7.36,1.291,6.77,.80,red52,Sign);
letters('t52-front-name','台北市召會第五十二聚會所',2.70,7.35,1.291,8.78,.65,red52,Sign);
for(let i=0;i<7;i++)box('t52-banner-bottom-bracket',-8.26+i*2.50,6.78,1.10,.05,.10,.38,'#525958',Sign);
const Canopy=group('t52-blue-curved-canopy',Second);let width=16.82,rad=.63,cy=7.92,cz=.88;
for(let i=0;i<12;i++){let a=i/12*Math.PI*.64,b=(i+1)/12*Math.PI*.64;let y=cy+rad*Math.sin(a),yy=cy+rad*Math.sin(b),z=cz+rad*Math.cos(a),zz=cz+rad*Math.cos(b);let m=box('t52-blue-canopy-arched-panel',-.71,0,0,width,.055,Math.hypot(yy-y,zz-z)+.028,['#427e96','#4f899e','#3d728b'][i%3],Canopy);m.position.set(-.71,(y+yy)/2,(z+zz)/2);m.rotation.x=-Math.atan2(yy-y,zz-z)}
for(let i=0;i<19;i++){let x=-9.06+i*.93;for(let j=0;j<12;j++){let a=j/12*Math.PI*.64,b=(j+1)/12*Math.PI*.64;rod('t52-canopy-silver-curved-rib',[x,cy+rad*Math.sin(a),cz+rad*Math.cos(a)],[x,cy+rad*Math.sin(b),cz+rad*Math.cos(b)],.018,'#a0b2b2',Canopy)}}
const P=group('t52-north-two-faced-projecting-sign',Front);P.position.set(-8.75,0,2.12);
box('t52-side-sign-silver-shell',0,5.40,0,.18,2.65,1.27,'#b9b8b4',P);for(let y of [5.55,7.67])box('t52-sign-metal-support',0,y,-1.10,.12,.09,2.30,'#646963',P);
function sideFace(n,t,side){const q=group(n+'-plane',P);q.position.x=side*.10;q.rotation.y=side*Math.PI/2;box(n+'-white-panel',0,5.42,.008,1.20,2.61,.02,'#eeeae3',q);letters(n,t,0,6.73,.034,1.04,2.32,red52,q,true);}
sideFace('t52-north-scripture','神愛世人',-1);sideFace('t52-south-scripture','耶穌是主',1);
const Bank=group('t52-bank-ground',Front);Bank.userData.isHall=false;box('t52-bank-wide-green-ribbon',-.72,3.27,.94,16.65,1.26,.50,'#60af91',Bank);box('t52-bank-left-pale-green-ribbon',-4.21,3.28,1.227,9.65,1.23,.018,'#dee8d7',Bank);
letters('t52-bank-brand','陽信銀行',-5.70,3.90,1.25,5.45,.72,'#3c8a68',Bank);letters('t52-bank-english','SUNNY BANK',-.70,3.77,1.25,3.30,.26,'#3c8a68',Bank);letters('t52-bank-branch','延吉分行',5.10,3.87,1.25,4.10,.56,'#f0f1e7',Bank);
box('t52-bank-gray-white-awning',-.71,3.13,.71,16.65,.17,1.35,'#bdbeb4',Bank);for(let i=0;i<20;i++)box('t52-bank-awning-joint',-8.91+i*.86,3.10,.69,.035,.05,1.28,'#8f928a',Bank);
glazing52('t52-independent-bank-ground-window',-.82,.32,.12,15.85,2.58,Bank);for(let x of [-8.77,-5.08,-1.2,2.65,6.77])box('t52-bank-column',x,.02,.27,.29,3.25,.46,white52,Bank);
box('t52-bank-roll-grille',-.70,.25,.275,2.20,2.74,.11,'#696e68',Bank);for(let y=.33;y<2.9;y+=.12)box('t52-bank-grille-line',-.70,y,.345,2.19,.025,.025,'#9b9b90',Bank);
box('t52-bank-red-entry-mat',4.43,.035,1.09,2.0,.06,1.55,'#9f4e45',Bank);
const Entry=group('t52-shared-door',Front);Entry.userData.isHall=false;const ex=9.82;
box('t52-independent-entrance-annex',ex,0,-.75,3.25,5.12,1.80,'#bbb6a8',Entry);
box('t52-entrance-dark-setback',ex,.04,.12,2.34,2.72,.10,'#525e5c',Entry);
box('t52-shared-glass-door-left',ex-.54,.28,.23,1.02,2.23,.05,'#718983',Entry);box('t52-shared-glass-door-right',ex+.54,.28,.23,1.02,2.23,.05,'#718983',Entry);
for(let x of [ex-1.41,ex+1.41])box('t52-white-arch-pillar',x,0,1.31,.22,3.68,.44,white52,Entry);
box('t52-arch-white-crossbeam',ex,3.30,1.31,3.08,.39,.43,white52,Entry);
let sh=new T.Shape();sh.moveTo(-1.41,0);sh.absarc(0,0,1.41,Math.PI,0,true);sh.lineTo(-1.41,0);let arch=new T.Mesh(new T.ShapeGeometry(sh,32),mat('#b9a17b'));arch.position.set(ex,3.70,1.31);arch.name='t52-gold-brown-arch-infill';Entry.add(arch);for(let j=0;j<30;j++){let a=Math.PI-j*Math.PI/30,b=Math.PI-(j+1)*Math.PI/30;rod('t52-white-arch-curve',[ex+1.41*Math.cos(a),3.7+1.41*Math.sin(a),1.36],[ex+1.41*Math.cos(b),3.7+1.41*Math.sin(b),1.36],.052,white52,Entry)}
rod('t52-arch-white-diagonal',[ex-1.05,3.73,1.36],[ex+.65,4.93,1.36],.041,white52,Entry);box('t52-shared-entrance-first-step',ex,.02,.55,2.34,.16,.70,'#918f7f',Entry);
box('t52-11-address-plate',ex+.93,1.4,.25,.33,.23,.027,'#e5e4db',Entry);letters('t52-11-number','11',ex+.93,1.52,.275,.23,.14,'#3f7053',Entry);
const Stack=group('t52-other-tenant-wayfinding',Front);Stack.userData.isHall=false;Stack.position.set(8.70,0,1.10);box('t52-bank-tall-projecting-green-sign',0,7.61,0,.18,5.68,1.14,'#8bb993',Stack);for(let side of [-1,1]){let q=group('t52-tenant-wayfinding-side',Stack);q.position.x=side*.105;q.rotation.y=side*Math.PI/2;letters('t52-vertical-bank','陽信銀行',0,10.49,.023,.93,3.66,'#286b53',q,true);for(let i=0;i<4;i++){let y=6.78-i*.77;box('t52-tenant-colored-panel',0,y,.016,1.12,.72,.03,['#40516f','#394d4b','#985574','#476f9b'][i],q)}}
const Parking=group('t52-parking-wayfinding',Front);Parking.userData.isHall=false;box('t52-parking-sign-post',11.12,0,2.16,.14,6.33,.14,'#686e64',Parking);box('t52-b1-green-wayfinding',11.12,4.30,2.19,1.22,1.64,.16,'#427b68',Parking);box('t52-b1-yellow-panel',11.12,4.54,2.284,1.08,1.30,.025,'#e2c553',Parking);letters('t52-b1-public-parking','B1室內',11.12,5.51,2.306,.94,.28,'#304792',Parking);letters('t52-b1-flat-parking','平面車位',11.12,5.20,2.306,.92,.24,'#304792',Parking);letters('t52-parking-right-arrow','→',11.12,4.44,2.31,.60,.27,'#dce6d8',Parking);
const N=group('t52-neighbor-context');N.userData.isHall=false;if(context){box('t52-north-distinct-red-brick-neighbor',-12.1,0,-.12,6.2,11.7,14.9,'#b98272',N);for(let i=0;i<3;i++){box('t52-north-neighbor-dark-window',-12.2,3.2+i*2.72,F+.06,4.8,1.34,.11,'#746e63',N)}box('t52-south-distinct-brown-building',15.8,0,-.3,7.7,12.6,14.6,'#ae998c',N);for(let i=0;i<3;i++)box('t52-south-neighbor-window',15.6,3.4+i*2.8,F-.1,5.5,1.3,.11,'#686b60',N);box('t52-public-front-pavement',0,-.09,F+1.67,32.0,.10,3.35,'#bbb9a9',N);box('t52-green-street-side-strip',0,-.055,F+3.6,32.0,.05,.8,'#70aaa4',N)}N.visible=false;
return {s}}
