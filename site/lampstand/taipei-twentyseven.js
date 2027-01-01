import * as T from '../vendor/three/three.module.min.js';
// Taipei 27: 2018 entrance photographs and 2025 street context, documented shared 13R/12R host.
export function taipeiTwentyseven(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}




const W=19.8,Dep=20.8,F=Dep/2,lv0=3.55,lv=2.79,H=lv0+12*lv,stone='#c5c3b5',tileTan='#bdb9a7',blue='#267cb0',glassGreen='#496d64',shade='#8a8a7e',whiteInk='#f2f0e9';
s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:false,currentFacadeVerified:false,unitVerified:false,documentedHallFloor:1,entrancePhotoDate:'2018-09/10',visibleLevels:13,documentedHostLevels:13};
let P=group('t27-shared-host',s);P.userData.isHall=false;
function tiled(n,x,y,z,w,h,d,c=stone,p=P){let o=box(n,x,y,z,w,h,d,c,p);o.material=tile(c,w,h);return o}
// 13R and nearby 12R mass are government-confirmed shared housing; unobserved faces and dimensions deliberately approximate.
tiled('t27-13R-host',-2.1,0,-1.43,13.7,H,Dep-2.86,stone,P);
tiled('t27-12R-side-wing',6.60,0,-2.95,7.25,H-lv,Dep-5.90,stone,P);
function pane(n,x,y,z,w,h,p=P,cols=2,c=glassGreen){let q=group(n,p);box('t27-dark-window',x,y,z,w,h,.10,c,q);for(let j=0;j<=cols;j++)box('t27-window-mullion',x-w/2+j*w/cols,y,z+.068,.060,h,.06,'#b2b6ab',q);for(let yy of [y,y+h-.042])box('t27-window-horizontal',x,yy,z+.068,w,.048,.052,'#aaaea3',q);return q}
let B=group('t27-host-street-context',P);B.userData.isHall=false;B.position.set(-9.05,0,-1.43);B.rotation.y=-Math.PI/2;
for(let fl=0;fl<11;fl++){let y=lv0+lv+.48+fl*lv;for(let x of [-5.65,-.12,5.42]){pane('t27-distant-street-window',x,y,.05,3.25,1.22,B,3,'#65776d');box('t27-street-balcony-platform',x,y-.32,.41,3.72,.17,.84,'#c6c2ae',B);box('t27-street-balcony-low-wall',x,y-.15,.79,3.72,.47,.15,'#c6c4b2',B);box('t27-street-balcony-silver-top',x,y+.33,.79,3.72,.045,.09,'#979b90',B);if((fl+Math.round(x))%3===0)box('t27-distant-air-conditioner',x+1.18,y-.55,.34,.57,.53,.38,'#a5a99f',B)}}
let L=group('t27-lower-photo-frontage',s);L.userData.photoDate='2018-09/10';const z=F-.23,mainX=-1.25;
tiled('t27-lower-arcade-back-mass',0,0,F-2.70,W,lv0+lv,4.18,tileTan,L);
for(let X of [-6.6,3.72,9.42])tiled('t27-cream-tile-column',X,0,F+.20,.86,lv0+lv,1.20,stone,L);
box('t27-arcade-overhang',.85,lv0-.18,F+.03,17.1,.25,1.77,'#c4c0ad',L);box('t27-second-arcade-top',.85,lv0+lv-.15,F+.05,17.1,.18,1.78,'#c6c3b6',L);
// Photo-evidenced recessed facade, not a claim of indoor dimensions.
let U=group('t27-upstairs-recessed-bay',L);box('t27-upstairs-dark-recess',mainX,lv0+.42,z-.15,8.0,2.18,.12,'#777d6f',U);
for(let x of [-3.9,-.64,2.18])pane('t27-upstairs-green-window',x,lv0+.86,z-.06,2.1,1.04,U,2,'#526a5a');
box('t27-upstairs-low-wall',mainX,lv0+.02,z+.20,8.1,.57,.17,'#bcb9a7',U);
box('t27-upstairs-ac',2.55,lv0+1.48,z+.22,.70,.54,.39,'#c1c0b0',U);let fan=new T.Mesh(new T.TorusGeometry(.20,.025,6,28),mat('#777b6f'));fan.position.set(2.55,lv0+1.76,z+.43);U.add(fan);
let D=group('t27-recessed-glass-entry',L);D.userData.currentVerified=false;box('t27-arcade-dark-back',mainX,0,z-.16,8.0,3.25,.18,'#777b68',D);
pane('t27-left-glazing',-3.86,.20,z+.04,2.75,2.43,D,2,'#4b645a');pane('t27-right-glass-entry',-.2,.15,z+.045,3.65,2.66,D,3,'#40594f');
for(let x of [-.42,.12])rod('t27-glass-door-pull',[x,1.08,z+.17],[x,1.78,z+.17],.025,'#a6b5a9',D);
let em=group('t27-glass-door-ornament-approx',D);em.position.set(-.05,1.54,z+.122);for(let r of [.24,.18]){let t=new T.Mesh(new T.TorusGeometry(r,.012,6,40),mat('#c1c7bd'));em.add(t)}
box('t27-shallow-arcade-step',mainX,.02,z+.46,8.08,.17,.75,'#a59a84',D);box('t27-terracotta-arcade-floor',mainX,0,z-.1,8.12,.035,1.80,'#ad8f73',D);
for(let x of [-5.95,-2.4,2.63]){let lamp=new T.Mesh(new T.CylinderGeometry(.12,.12,.045,18),mat('#e2d8b7'));lamp.position.set(x,lv0-.21,F+.17);L.add(lamp)}
let sign=group('t27-photo-evidenced-2018-signage',L);sign.userData.currentVerified=false;sign.position.z=.42;
box('t27-blue-name-board',mainX,3.08,F+.61,8.05,.89,.16,blue,sign);
box('t27-white-round-emblem-field',-4.63,3.08,F+.704,1.14,.89,.04,'#e2e2db',sign);let logo=group('t27-round-blue-emblem-approx',sign);logo.position.set(-4.63,3.53,F+.738);for(let r of [.37,.28])logo.add(new T.Mesh(new T.TorusGeometry(r,.013,6,44),mat('#376c9c')));letters('t27-blue-logo-greek','ΕΝ',0,.10,.012,.30,.13,'#386d9b',logo);letters('t27-blue-logo-lower','ΧΡ',0,-.07,.012,.30,.15,'#386d9b',logo);
letters('t27-photo-name','台北市召會',-1.46,3.54,F+.708,4.70,.66,whiteInk,sign);
// Photo small white suffix cannot be read reliably; model only fragmented marks, not a guessed phrase.
let unclear=group('t27-unreadable-end-number',sign);for(let i=0;i<6;i++)box('t27-small-unreadable-mark',1.50+i*.13,3.43+(i%3)*.023,F+.701,.052+(i%2)*.025,.087+(i%3)*.021,.018,'#e2e5dc',unclear);
let V=group('t27-left-projecting-board',sign);V.position.set(-6.65,3.82,F+.73);box('t27-projecting-case',0,0,0,.17,2.23,.91,'#cecec6',V);for(let y of [.18,2.02])box('t27-projecting-wall-bracket',0,y,-.62,.11,.09,.35,'#8c9085',V);
let F1=group('t27-documented-sign-face',V);F1.position.set(.092,0,0);F1.rotation.y=Math.PI/2;box('t27-white-love-field',0,.21,.02,.80,1.94,.04,'#d9d9d1',F1);letters('t27-photo-love','神愛世人',0,1.20,.048,.72,1.88,'#a34d47',F1,true);box('t27-blue-bottom-strip',0,0,.021,.80,.29,.04,'#3b7093',F1);for(let j=0;j<5;j++)box('t27-unreadable-bottom-mark',-.29+j*.145,.11,.049,.073,.073,.011,'#bfc5c2',F1); // reverse left blank: not visible in provided photos
let S=group('t27-adjacent-shop',s);S.userData.isHall=false;box('t27-neighbor-cavity',6.68,0,z-.13,5.13,3.25,.12,'#778169',S);pane('t27-neighbor-store-glass',6.68,.14,z+.05,4.48,2.70,S,3,'#465c51');box('t27-neighbor-blue-sign-without-unreadable-name',6.68,3.08,F+1.03,5.13,.89,.16,'#357da8',S);box('t27-neighbor-yellow-square',4.59,3.22,F+1.123,.66,.60,.02,'#d5b24c',S);for(let i=0;i<4;i++)box('t27-unreadable-shop-mark',4.43+i%2*.24,3.30+Math.floor(i/2)*.25,F+1.14,.12,.13,.015,'#a68a39',S);
let C=group('t27-neighbor-context',s);C.visible=context;let court=group('t27-shared-terrace-court',C);court.userData.isHall=false;box('t27-tan-paved-court',0,-.065,F+3.5,W+2,.065,7.3,'#bfb49b',court);for(let x=-W/2-1;x<W/2+1;x+=.53)box('t27-court-joint',x,.006,F+3.5,.014,.008,7.22,'#a29c87',court);for(let j=0;j<16;j++)box('t27-court-joint',0,.006,F+.18+j*.45,W+1.95,.008,.014,'#9d9b86',court);for(let k=1;k<=2;k++)box('t27-dark-paving-band',0,.012,F+k*2.5,W+2,.012,.28,'#858a80',court);
function pot(x,zz,h){let q=group('t27-photo-potted-plant',C);box('t27-terracotta-pot',x,0,zz,.37,.30,.37,'#ab7660',q);for(let i=0;i<8;i++){let a=i*2.4,o=new T.Mesh(new T.IcosahedronGeometry(1,0),mat(['#678658','#4d7545','#829567'][i%3]));o.position.set(x+.14*Math.cos(a),.35+h*.45+.085*Math.sin(i*3.1),zz+.14*Math.sin(a));o.scale.set(.15,.16+h*.08,.13);q.add(o)}}
for(let [x,h] of [[-6,.5],[-5.4,.38],[-4.7,.42],[-3.95,.55],[-2.9,.50],[1.92,.48],[2.62,.61],[3.48,.47]])pot(x,z+.79,h);
box('t27-low-terrace-wall',-9.72,0,F+1.9,.24,.73,5.5,'#c2c0ad',C);
return {s,w:W,d:Dep+5,h:H,footprint:[W,Dep]};
}