import * as T from '../vendor/three/three.module.min.js';
// Xinji Building: 22 floors and five basement levels, documented church use and public streets.
export function taipeiXinjiBuilding(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "BTM Kai","DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const W=38,D=43,F=D/2,H=99.1,stone='#b3ada0',lightstone='#c2bbac',darkgray='#535d60',dk='#34474d',greenG='#4b8583',blueG='#4d8199',whiteX='#d7d7cf';
s.userData={registeredFloors:22,basementFloors:5,heightEstimate:99.1,sharedHost:true,hallFloors:[3,8],exhibitionFloor:4,mainMeetingBasement:-2,officeFloor:'5樓之1',bookroomFloor:1,productServiceRegistryFloor:22,unitVerified:false,interiorVerified:false,parkingDrivewayVerified:true,roofSatelliteVerified:true,roofSurveyed:false,footprintSurveyed:false,noVerifiedRoofSign:true,streetDate:'2025-01/02/05',bookroomPhotoDate:'2026-07/12'};
const texM=new Map();
function stoneMat(c,w,h){if(typeof document==='undefined')return mat(c);let k=[c,w,h].join('|');if(texM.has(k))return texM.get(k);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#88847a';g.fillRect(0,0,256,256);let seed=1725;function random(){seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296}for(let j=0;j<4;j++)for(let i=0;i<4;i++){let v=172+Math.floor(random()*15);g.fillStyle=c===lightstone?'#c1b8a7':'rgb('+(v+4)+','+(v+1)+','+(v-8)+')';g.fillRect(i*64+.6,j*64+.6,62.6,62.6)}for(let i=0;i<11000;i++){let v=115+Math.floor(random()*125);g.fillStyle='rgba('+v+','+(v-2)+','+(v-9)+',.30)';g.fillRect(random()*256,random()*256,1+random(),1+random())}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.5,w/4.6),Math.max(.5,h/4.6));let a=new T.MeshStandardMaterial({map:t,roughness:.88});texM.set(k,a);return a}
function st(n,x,y,z,w,h,d,c,p=s){let o=box(n,x,y,z,w,h,d,c,p);o.material=stoneMat(c,w,h);return o}
function glassPanel(n,x,y,z,w,h,p,blue=true,cols=0){let q=group(n,p);box(n+'-reflective-back',x,y,z-.04,w,h,.13,blue?'#466d7e':'#345f5c',q);let nC=cols||Math.ceil(w/2.15);
for(let i=0;i<nC;i++){let xx=x-w/2+(i+.5)*w/nC;let co=blue?['#55849b','#45758b','#5f8da0','#4a7a93','#678e9e']:['#4d827d','#528b81','#628f86','#477c78','#6d978a'];box('xj22-exterior-pane',xx,y+.025,z+.06,w/nC-.045,h-.05,.055,co[i%5],q);if(context||i%2===0)box('xj22-curtain-mullion',xx-w/nC/2+.014,y,z+.10,.025,h,.031,'#48646a',q)}
for(let yy of [y,y+h-.034])box('xj22-horizontal-window-frame',x,yy,z+.10,w,.035,.039,'#62797d',q);return q}
const tower=group('xj22-tower');tower.userData.isHall=false;
st('xj22-podium-mass',0,0,0,W,17.2,D,stone,tower);
st('xj22-upper-central-tower',.8,17.2,-.85,36.4,H-17.2,D-1.70,lightstone,tower);
const north=group('xj22-north-front',tower);north.position.z=F-.055;
const East=group('xj22-east-facade',tower);East.position.x=-W/2+.025;East.rotation.y=-Math.PI/2;
const South=group('xj22-south-facade',tower);South.position.z=-F+.07;South.rotation.y=Math.PI;
const West=group('xj22-west-facade',tower);West.position.x=W/2-.035;West.rotation.y=Math.PI/2;
function belt(n,x,y,z,w,h,p){st(n,x,y,z,w,h,.16,lightstone,p)}
function floorY(f){return 18.4+(f-5)*4.42}
// Five-storey podium and 18 upper bands; upper floor divisions follow documented 22F height.
for(let f=5;f<=22;f++){let y=floorY(f);let w=29.5,c=3.4;let nTop=f===22;glassPanel('xj22-north-window-band-'+f,c,y,0.11,w,nTop?2.05:2.98,north,true);belt('xj22-north-stone-spandrel-'+f,c,y+(nTop?2.06:3.00),.10,w,nTop?.75:1.38,north);
 if(f!==22){glassPanel('xj22-north-left-glass-strip-'+f,-16.78,y,.09,3.10,2.98,north,true,2);belt('xj22-north-left-spandrel-'+f,-16.78,y+3.00,.09,3.10,1.38,north)}
 // East facade from January side angle: two projecting stepped glass/stone strips and narrow recess.
 let parts=[[-13.3,11.5,.22],[-2.9,8.9,-.20],[7.65,10.7,.48],[16.5,5.7,.10]];
 for(let [x,width,z] of parts){glassPanel('xj22-east-stepped-band-'+f,x,y,z,width,nTop?2.05:2.98,East,false);belt('xj22-east-spandrel-'+f,x,y+(nTop?2.06:3.00),z,width,nTop?.75:1.38,East)}
 // Rear and west evidence is limited to broad material stripes and side photos, no private details.
 glassPanel('xj22-south-shared-office-band-'+f,-2,y,.08,25.7,nTop?2.05:2.98,South,false);
 glassPanel('xj22-west-shared-office-band-'+f,1.2,y,.05,29.0,nTop?2.05:2.98,West,true);
}
st('xj22-north-wide-stone-vertical-pier',-12.15,17.2,.19,5.1,H-17.3,.42,stone,north);
for(let x of [-18.95,18.48])st('xj22-north-slim-edge-piers',x,17.2,.10,.55,H-17.3,.23,lightstone,north);
for(let x of [-19.3,-7.5,2.5,13.05,19.6])st('xj22-east-tall-white-stone-vertical',x,17.2,.34,.58,H-17.2,.30,lightstone,East);
for(let y of [17.0,35.35,93.3]){st('xj22-north-heavy-horizontal-coping',2.5,y,.34,32.7,.40,.90,lightstone,north);st('xj22-east-heavy-horizontal-coping',1.4,y,.40,37.6,.38,1.0,lightstone,East)}
// Deep rectangular recesses above podium and at tower crown. They are architectural voids, not signs.
function northInset(n,y,w,h){let q=group(n,north);box('xj22-recess-dark-inner-top',3.2,y+h-.36,.66,w,.54,.87,'#545959',q);st('xj22-inset-left-stone-jamb',3.2-w/2+.28,y,.65,.56,h,.77,stone,q);st('xj22-inset-right-stone-jamb',3.2+w/2-.28,y,.65,.56,h,.77,stone,q);glassPanel('xj22-inset-window-back',3.2,y,.25,w-1.12,h-.58,q,true);st('xj22-inset-head',3.2,y+h,.71,w,.50,.86,stone,q)}
northInset('xj22-lower-rectangular-inset',17.7,21.7,8.5);northInset('xj22-upper-rectangular-inset',92.0,19.3,3.2);
const Roof=group('xj22-roof-no-scripture',tower);Roof.userData.isHall=false;
box('xj22-flat-tower-roof',.85,H-.17,-.85,36.3,.20,D-1.7,'#7c817e',Roof);for(let x of [-17.12,18.75])st('xj22-top-parapet-side',x,H-.08,-.85,.20,.42,D-1.75,lightstone,Roof);for(let z of [-21.39,19.67])st('xj22-top-parapet-edge',.85,H-.08,z,36.4,.42,.20,lightstone,Roof);
// North / Xinyi Road: bank, publicly visible main lobby and large circular window.
const N0=group('xj22-ground-north-public-front',north);
glassPanel('xj22-north-green-podium-glass',0,0.45,.20,36.1,13.5,N0,false,16);
for(let x of [-18.1,-13.7,-.4,10.1,18.1])st('xj22-front-gray-pier',x,0,.49,1.12,14.6,.96,stone,N0);
for(let y of [4.85,8.90,12.95])st('xj22-front-stone-beam',0,y,.29,W,.45,.64,stone,N0);
const Bank=group('xj22-north-dbs-bank',N0);Bank.userData.isHall=false;
box('xj22-dbs-red-fascia',-10.7,7.55,.79,15.0,1.15,.29,'#b94245',Bank);box('xj22-dbs-black-sign-field-left',-13.2,7.58,.955,5.4,1.07,.035,'#2a3138',Bank);letters('xj22-dbs-bank-left','星展銀行',-13.9,8.11,.98,3.6,.65,'#e3e1da',Bank);letters('xj22-dbs-english','DBS',-11.25,8.12,.98,1.40,.66,'#e5e8e4',Bank);box('xj22-dbs-bank-red-mark',-11.91,7.96,1.011,.47,.40,.025,'#cc4c43',Bank);
box('xj22-dbs-black-sign-field-right',-2.3,7.58,.955,5.0,1.07,.035,'#2a3138',Bank);letters('xj22-dbs-bank-right','星展銀行',-3.15,8.11,.98,3.2,.65,'#e3e1da',Bank);letters('xj22-dbs-english-right','DBS',-.95,8.12,.98,1.30,.66,'#e3e8e3',Bank);box('xj22-bank-revolving-door-back',-7.2,.13,.40,3.65,4.35,.24,'#3b5356',Bank);
const Lobby=group('xj22-north-revolving-door',N0);Lobby.userData.isHall=false;
const lx=5.2,lz=1.03;
let cyl=new T.Mesh(new T.CylinderGeometry(1.68,1.68,3.42,24,1,true,Math.PI*.0,Math.PI*1.02),new T.MeshStandardMaterial({color:'#6b918b',transparent:true,opacity:.53,roughness:.21,side:T.DoubleSide}));cyl.rotation.y=-Math.PI/2;cyl.position.set(lx,1.90,lz);cyl.name='xj22-curved-lobby-glass';Lobby.add(cyl);
for(let i=0;i<8;i++){let a=i*Math.PI/7;rod('xj22-revolving-door-metal-mullion',[lx+1.66*Math.cos(a),.21,lz+1.66*Math.sin(a)],[lx+1.66*Math.cos(a),3.52,lz+1.66*Math.sin(a)],.045,'#a5afaa',Lobby)}
box('xj22-lobby-black-header',lx,3.53,1.06,3.9,.57,.35,'#24383a',Lobby);box('xj22-lobby-blue-name-panel',lx,3.72,1.29,3.82,.34,.075,'#315c9d',Lobby);letters('xj22-north-building-name','信基大樓',lx,3.88,1.34,3.43,.24,'#f0d5a6',Lobby);
for(let x of [lx-2.70,lx+2.70])box('xj22-lobby-side-glass-leaf',x,.18,.86,1.18,3.43,.07,'#496c65',Lobby);
letters('xj22-460-address','460',10.15,2.10,1.02,1.02,.38,'#a8a8a0',N0);
function circleWindow(n,x,y,w,h,p,z=.47){let q=group(n,p);glassPanel(n+'-dark-green-glass',x,y,z,w,h,q,false,5);const cY=y+h*.51,R=Math.min(w,h)*.47;for(let j=0;j<60;j++){let a=j*Math.PI*2/60,b=(j+1)*Math.PI*2/60;rod('xj22-silver-circle-grid',[x+R*Math.cos(a),cY+R*Math.sin(a),z+.19],[x+R*Math.cos(b),cY+R*Math.sin(b),z+.19],.049,'#bfc5bd',q)}for(let sg of [-1,1])rod('xj22-silver-cross-diagonal',[x-w*.47,y+h*.04,z+.20],[x+w*.47,y+h*(sg>0?.96:.04),z+.20],.046,'#bfc5bd',q);rod('xj22-silver-diagonal-b',[x-w*.47,y+h*.96,z+.20],[x+w*.47,y+h*.04,z+.20],.046,'#bfc5bd',q);box('xj22-circle-horizontal-grid',x,cY,z+.21,w,.09,.09,'#bfc5bd',q);box('xj22-circle-vertical-grid',x,y+.02,z+.21,.09,h,.09,'#bfc5bd',q);return q}
circleWindow('xj22-north-glass-circle-x',14.2,.45,6.63,8.05,N0,.60);
// Rounded canopy band with green glass underneath and discrete silver ribs.
const canopy=group('xj22-north-rounded-projection',N0);
st('xj22-front-rounded-canopy-slab',3.25,12.75,1.30,29.6,2.02,2.77,stone,canopy);
for(let x of [-11.6,18.1]){let cy=new T.Mesh(new T.CylinderGeometry(1.33,1.33,2.02,22),stoneMat(stone,4.8,2.0));cy.position.set(x,13.76,1.32);canopy.add(cy)}
box('xj22-glass-canopy-underside',3.25,12.57,1.45,29.4,.13,2.59,'#66847e',canopy);for(let x=-10;x<18;x+=3.7)box('xj22-canopy-underside-beam',x,12.37,1.45,.18,.37,2.62,'#9ba79f',canopy);
const Blue=group('xj22-west-blue-church-pole');Blue.position.set(19.0,0,F+3.2);
st('xj22-blue-pole-stone-base',0,0,0,1.01,1.10,.91,stone,Blue);rod('xj22-chrome-pole',[-.39,1.10,.08],[-.39,7.35,.08],.15,'#b9c0bd',Blue);box('xj22-blue-pole-panel',.27,1.11,0,1.06,6.11,.14,'#2b65a3',Blue);letters('xj22-west-blue-church-name','台北市召會',.27,4.67,.087,.82,4.16,'#e5d9bd',Blue,true);box('xj22-blue-small-schedule-block',.27,1.22,.091,.86,1.12,.024,'#3269ad',Blue);
const E0=group('xj22-east-ground-bookroom',East);E0.userData.isHall=false;
glassPanel('xj22-east-podium-green-window',0,.35,.15,39.0,13.6,E0,false,16);
for(let x of [-19.6,-8.5,2.3,10.4,18.6])st('xj22-east-ground-stone-pier',x,0,.34,1.14,16.5,.65,stone,E0);
for(let y of [3.95,9.23,14.25])st('xj22-east-long-stone-band',0,y,.24,39.2,.72,.45,stone,E0);
const book=group('xj22-east-bookroom',E0);
st('xj22-bookroom-large-right-stone-block',11.2,0,.55,15.9,16.05,1.0,lightstone,book);circleWindow('xj22-east-bookroom-circle-x',11.15,.51,10.25,8.0,book,1.16);
box('xj22-bookroom-long-teal-sign',11.1,9.72,1.12,15.3,1.25,.26,'#287d79',book);letters('xj22-east-bookroom-name','臺灣福音書房',11.8,10.34,1.274,12.37,.85,'#eceae1',book);
let em=group('xj22-bookroom-round-emblem',book);em.position.set(4.78,10.33,1.28);em.add(new T.Mesh(new T.TorusGeometry(.36,.025,8,36),mat('#e0e7d9')));for(let i=0;i<6;i++){let a=i*Math.PI/3;let m=new T.Mesh(new T.TorusGeometry(.08,.013,8,18),mat('#e1e9de'));m.position.set(.19*Math.cos(a),.19*Math.sin(a),0);em.add(m)}
for(let x of [7.76,13.68]){box('xj22-bookroom-two-square-upper-windows',x,12.1,1.11,2.12,1.95,.14,'#68716c',book);box('xj22-small-square-window-silver-line',x,12.15,1.20,1.85,.06,.11,'#a6aaa2',book)}
box('xj22-bookroom-left-glass-door',-.18,.16,.66,3.85,4.03,.11,'#3b5153',book);for(let j=0;j<4;j++)box('xj22-bookroom-door-metal-divider',-1.93+j*1.17,.18,.75,.059,3.93,.08,'#b6c2bd',book);
box('xj22-bookroom-small-entry-teal-name',-.18,4.20,.76,3.85,.34,.17,'#297b75',book);letters('xj22-east-bookroom-entry-small','臺灣福音書房',-.18,4.37,.86,3.50,.25,'#e7e8db',book);
const Pole=group('xj22-east-bookroom-vertical-pole',E0);Pole.position.set(16.74,0,3.56);st('xj22-teal-pole-stone-base',0,0,0,.73,.83,.65,stone,Pole);rod('xj22-bookroom-steel-pole',[-.44,.75,.02],[-.44,6.83,.02],.13,'#b6bdb9',Pole);box('xj22-bookroom-vertical-teal-panel',.19,2.63,0,1.06,4.25,.14,'#2b7d77',Pole);letters('xj22-east-bookroom-pole-name','臺灣福音書房',.19,4.72,.085,.76,3.90,'#eff0e9',Pole);box('xj22-bookroom-pole-bottom-light',.19,.85,0,1.06,1.75,.14,'#e7e5df',Pole);
const Portal=group('xj22-east-portal-columns',E0);Portal.userData.isHall=false;
for(let x of [-18.0,-12.5,-7.05,-1.6]){let c=new T.Mesh(new T.CylinderGeometry(.49,.61,7.0,18),stoneMat(stone,3.14,7));c.position.set(x,3.5,4.0);Portal.add(c);box('xj22-portal-dark-vertical-steel',x,7.0,4.0,.68,10.1,.69,'#454d50',Portal);for(let y of [6.82,7.35,7.91])box('xj22-portal-red-column-band',x,y,4.0,.91,.23,.91,'#b84942',Portal)}
for(let y of [11.6,16.4])box('xj22-dark-steel-cross-beam',-9.9,y,4.0,17.19,.67,.68,'#454e51',Portal);
for(let x of [-18,-12.5,-7.05,-1.6])box('xj22-east-portal-roof-ribs',x,16.4,2.12,.54,.58,3.9,'#59666a',Portal);
box('xj22-portal-glass-roof',-9.88,16.75,2.17,17.6,.15,4.10,'#9dafa9',Portal);
const plinth=group('xj22-east-gold-stone-building-name',E0);st('xj22-east-dark-monument',10.3,0,3.28,4.36,.59,1.02,'#7d776d',plinth);letters('xj22-east-gold-name','信基大樓',10.3,.36,3.82,3.80,.30,'#dfc289',plinth);
// SW shared public parking: 450 lane 11, separate from north lobby and bookstore.
const Garage=group('xj22-shared-garage');Garage.userData.isHall=false;Garage.position.set(32,0,-35);Garage.rotation.y=2.18;Garage.visible=false;
if(context){box('xj22-garage-green-painted-ramp',0,-.14,-1.6,9.1,.20,10.8,'#658572',Garage);let ramp=box('xj22-garage-down-ramp',0,0,-6.4,8.1,.25,7.2,'#577867',Garage);ramp.rotation.x=.20;ramp.position.y=-.68;
st('xj22-garage-left-stone-retaining-wall',-4.2,0,-4.5,.47,1.80,8.2,stone,Garage);st('xj22-garage-right-stone-retaining-wall',4.2,0,-4.5,.47,1.75,8.2,stone,Garage);
for(let x of [-4.1,4.1])box('xj22-garage-gray-post',x,0,.32,.44,4.5,.44,'#8a908a',Garage);
box('xj22-garage-wide-green-glass-canopy',0,4.42,-.90,10.2,.17,4.15,'#758c7e',Garage);for(let j=0;j<6;j++)box('xj22-garage-canopy-frame',-4.9+j*1.96,4.29,-.91,.10,.20,4.2,'#4f6460',Garage);
box('xj22-garage-black-panel-left',-3.40,3.29,.47,2.17,.86,.21,'#252f32',Garage);letters('xj22-garage-exit','出口',-3.13,3.82,.60,1.0,.38,'#f5f5ef',Garage);letters('xj22-garage-exit-icon','−',-4.08,3.77,.61,.49,.47,'#f7f6e9',Garage);let disc=new T.Mesh(new T.CircleGeometry(.29,24),mat('#bd4944'));disc.position.set(-4.08,3.77,.596);Garage.add(disc);
box('xj22-garage-center-yellow-cp',0,3.29,.47,4.56,.86,.21,'#e1bd46',Garage);letters('xj22-garage-parking-name','城市車旅',0,3.88,.60,3.82,.35,'#5d786b',Garage);letters('xj22-parking-english','CITY PARKING',0,3.54,.60,3.82,.26,'#486f91',Garage);
box('xj22-garage-black-panel-right',3.38,3.29,.47,2.17,.86,.21,'#262d30',Garage);letters('xj22-garage-entrance','入口',3.68,3.82,.60,1.0,.38,'#f5f5ef',Garage);letters('xj22-garage-down-arrow','↓',2.65,3.77,.61,.54,.52,'#f5f5ef',Garage);
box('xj22-garage-yellow-central-island',0,.02,-.23,.60,.17,3.02,'#bc9e41',Garage);box('xj22-garage-barrier-post',-.25,.18,-1.12,.35,.91,.45,'#d8b63c',Garage);box('xj22-garage-barrier-arm',-1.9,1.08,-1.12,3.30,.09,.16,'#efeee6',Garage);for(let i=0;i<4;i++)box('xj22-garage-red-arm-stripes',-3.2+i*.78,1.09,-1.02,.23,.06,.027,'#b85c52',Garage);
box('xj22-garage-front-street',0,-.15,2.3,11.3,.12,3.3,'#808781',Garage);for(let x of [-4.7,4.7])box('xj22-garage-side-paving',x,-.10,-1.8,1.0,.14,7.8,'#a9a79c',Garage);
box('xj22-garage-dark-underground-mouth',0,-1.98,-9.92,8.05,2.50,.15,'#293434',Garage);
}
const Context=group('xj22-public-context');Context.userData.isHall=false;
if(context){box('xj22-north-sidewalk',0,-.12,F+3.4,44,.12,6.8,'#9a9890',Context);box('xj22-east-plaza-pavers',-W/2-4.1,-.10,0,8.2,.10,43,'#adb0a5',Context);box('xj22-west-other-tower-context',29.8,0,-1.2,18,94,33,'#a49a8d',Context).visible=false;box('xj22-east-neighbor-curved-tower-context',-31.0,0,8.0,15.5,72,22,'#819299',Context).visible=false;
 for(let [x,z] of [[-12,F+3.8],[0,F+3.8],[12,F+3.8],[-W/2-5.7,-12],[-W/2-5.7,1],[-W/2-5.7,12]]){let stem=new T.Mesh(new T.CylinderGeometry(.15,.23,5.8,9),mat('#786f5e'));stem.position.set(x,2.9,z);Context.add(stem);for(let i=0;i<3;i++){let a=new T.Mesh(new T.IcosahedronGeometry(1.65+i*.18,1),mat(['#527b49','#628b52','#729761'][i]));a.position.set(x+(i-1)*1.03,5.5+i*.25,z+(i%2)*.70);Context.add(a)}let pl=box('xj22-sidewalk-low-planter',x,.02,z,2.8,.32,1.40,'#8a8b78',Context);for(let j=0;j<7;j++){let p=new T.Mesh(new T.IcosahedronGeometry(.26,1),mat('#66824b'));p.position.set(x-1.08+j*.36,.43,z);Context.add(p)}}
}
Context.visible=false;
// Batch repeated static facade boxes into a few instanced draws per material.
// The entrance, signage, semantic groups and other individual details remain separate.
tower.updateMatrixWorld(true);
const batches=new Map();tower.traverse(o=>{if(o.isMesh&&o.geometry===geo&&(/xj22-(exterior-pane|curtain-mullion|horizontal-window-frame)/.test(o.name)||o.name.endsWith('-reflective-back')||o.name.includes('-spandrel-'))){let a=batches.get(o.material);if(!a){a=[];batches.set(o.material,a)}a.push(o)}});
for(const [material,meshes] of batches){if(meshes.length<4)continue;const instances=new T.InstancedMesh(geo,material,meshes.length);instances.name='xj22-static-facade-instanced';for(let i=0;i<meshes.length;i++){instances.setMatrixAt(i,meshes[i].matrixWorld);meshes[i].removeFromParent()}instances.instanceMatrix.needsUpdate=true;instances.computeBoundingBox();tower.add(instances)}
if(!context){
 // The city view does not need independent meshes for decorative parts. Merge
 // all visible static geometry by material, preserving UVs and normals.
 // The detailed standalone viewer retains separate inspectable geometry above.
 s.updateMatrixWorld(true);const sources=[];s.traverse(o=>{if(o.isMesh)sources.push(o)});const grouped=new Map(),tmp=new T.Matrix4(),world=new T.Matrix4();
 function append(o,matrix){const geom=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geom.applyMatrix4(matrix);const p=geom.attributes.position,n=geom.attributes.normal,uv=geom.attributes.uv;let b=grouped.get(o.material);if(!b){b={p:[],n:[],uv:[]};grouped.set(o.material,b)}for(let j=0;j<p.count;j++){b.p.push(p.getX(j),p.getY(j),p.getZ(j));b.n.push(n?.getX(j)||0,n?.getY(j)||0,n?.getZ(j)||0);b.uv.push(uv?.getX(j)||0,uv?.getY(j)||0)}geom.dispose()}
 for(const o of sources){if(o.isInstancedMesh){for(let k=0;k<o.count;k++){o.getMatrixAt(k,tmp);world.multiplyMatrices(o.matrixWorld,tmp);append(o,world)}}else append(o,o.matrixWorld);o.removeFromParent()}
 const compact=group('xj22-city-batched-static');for(const [material,a] of grouped){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.uv,2));g.computeBoundingBox();const m=new T.Mesh(g,material);m.name='xj22-city-material-batch';compact.add(m)}
}
return {s}}
