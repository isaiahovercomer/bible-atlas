import * as T from '../vendor/three/three.module.min.js';
// Yingge, August 2026 street views plus Google place night photo; estimates, not surveyed dimensions.
export function newtaipeiYingge(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b',F=10.8,D=21.6;
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}



const W=6.25,Dep=13.4,Fp=Dep/2,g1=3.24,g2=3.15,top=g1+g2,wall='#b7b5ac',frame='#bdbab1',roof='#9ca6a7',glassDark='#596568',shutter='#858b89',creamSign='#e7e4d7',redInk='#ac4c4b',steel='#a8b0af',blackInk='#343d37';
s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,visibleLevels:3};
const P=group('nt8-hall-core');box('nt8-two-closed-storeys',0,0,-.12,W,top,Dep-.24,wall,P);
const Fg=group('nt8-ground-front',P);box('nt8-gray-pillar',-W/2+.14,0,Fp,.27,g1,.25,frame,Fg);box('nt8-gray-pillar',W/2-.14,0,Fp,.27,g1,.25,frame,Fg);
const S=group('nt8-roller-shutter',Fg);box('nt8-shutter-panel',-.54,.11,Fp+.025,4.64,2.70,.11,shutter,S);
for(let i=0;i<35;i++)box('nt8-shutter-slat',-.54,.14+i*.075,Fp+.089,4.61,.018,.025,'#6e7675',S);
for(const x of [-2.89,1.81])box('nt8-shutter-metal-guide',x,.05,Fp+.12,.10,2.82,.13,steel,S);
const E=group('nt8-pedestrian-grid-door',Fg);box('nt8-door-dark-recess',2.35,.10,Fp+.015,.93,2.71,.13,glassDark,E);box('nt8-door-metal-base',2.35,.10,Fp+.137,.89,.27,.05,steel,E);
for(let x=1.94;x<2.81;x+=.085)box('nt8-door-grid-vertical',x,.38,Fp+.17,.021,1.92,.025,steel,E);
for(let y=.39;y<2.30;y+=.09)box('nt8-door-grid-horizontal',2.35,y,Fp+.17,.86,.022,.025,steel,E);
for(const x of [1.88,2.83])box('nt8-door-outer-frame',x,.08,Fp+.19,.070,2.73,.08,steel,E);
box('nt8-door-horizontal-transom',2.35,2.32,Fp+.18,.94,.13,.08,steel,E);for(let x=1.96;x<2.79;x+=.13)box('nt8-door-upper-grille',x,2.48,Fp+.175,.032,.29,.04,steel,E);box('nt8-door-lock-plate',2.20,1.17,Fp+.20,.30,.38,.045,'#b3a18c',E);rod('nt8-door-handle',[2.20,1.24,Fp+.24],[2.20,1.48,Fp+.24],.022,steel,E);
const H=group('nt8-cream-signboard',Fg);box('nt8-long-cream-panel',0,2.82,Fp+.12,W-.16,.89,.21,creamSign,H);
letters('nt8-city-sign','新北市召會',-.62,3.28,Fp+.239,4.60,.78,redInk,H);letters('nt8-yingge','鶯歌',2.23,3.49,Fp+.239,1.04,.32,blackInk,H);letters('nt8-meeting-hall','聚會所',2.23,3.11,Fp+.239,1.03,.29,blackInk,H);
const B=group('nt8-blade-sign',P);box('nt8-projected-cream-lightbox',-2.77,3.60,Fp+.60,.22,2.95,.93,creamSign,B);
for(const y of [3.80,6.25])box('nt8-sign-metal-bracket',-2.77,y,Fp+.18,.12,.12,.54,steel,B);
const west=group('nt8-west-face',B);west.position.set(-2.77+.122,0,Fp+.60);west.rotation.y=Math.PI/2;
const east=group('nt8-east-face',B);east.position.set(-2.77-.122,0,Fp+.60);east.rotation.y=-Math.PI/2;
letters('nt8-west-text','神愛世人',0,5.075,.012,.83,2.74,redInk,west,true);letters('nt8-east-text','耶穌是主',0,5.075,.012,.83,2.74,redInk,east,true);
const U=group('nt8-upper-facade',P);box('nt8-upper-beige-frame',0,3.71,Fp+.015,W,top-3.71,.15,frame,U);
for(let i=0;i<4;i++){let x=-2.28+i*1.52;box('nt8-dark-inset-window-surround',x,3.84,Fp+.115,1.33,2.12,.14,'#9b9587',U);box('nt8-upper-grid-window',x,4.01,Fp+.194,1.07,1.79,.07,glassDark,U);
for(let j=0;j<=2;j++)box('nt8-white-window-vertical',x-.52+j*.52,4.00,Fp+.247,.047,1.82,.065,'#e5e0d5',U);
for(let k=0;k<=4;k++)box('nt8-white-window-crossbar',x,4.00+k*.45,Fp+.25,1.07,.045,.062,'#e5e0d5',U);
box('nt8-inset-window-sill',x,3.94,Fp+.24,1.23,.096,.25,'#b3ab9a',U)}
for(let k=0;k<18;k++)box('nt8-upper-tile-course',0,3.77+k*.14,Fp+.098,W,.012,.015,'#aaa79e',U);for(let k=0;k<18;k++){for(let x=-3.08+(k%2)*.10;x<3.1;x+=.22)box('nt8-upper-tile-joint',x,3.77+k*.14,Fp+.097,.009,.14,.009,'#aaa79e',U)}
const R=group('nt8-open-terrace',P);box('nt8-terrace-floor',0,top-.05,0,W+.05,.18,Dep,'#a9a49a',R);
box('nt8-terrace-back-inset',0,top+.06,-4.0,W-.24,2.35,3.5,'#777e7b',R);
box('nt8-cream-tiled-terrace-parapet',0,top+.04,Fp+.025,W,.80,.20,wall,R);
for(let j=0;j<6;j++){box('nt8-parapet-tile-line',0,top+.10+j*.12,Fp+.134,W,.012,.013,'#aaa79e',R);for(let x=-3.08+(j%2)*.10;x<3.1;x+=.22)box('nt8-parapet-tile-joint',x,top+.10+j*.12,Fp+.134,.009,.12,.009,'#aaa79e',R)}
for(let x=-2.8;x<=2.81;x+=.35)box('nt8-terrace-gray-rail',x,top+.81,Fp-.045,.025,.65,.035,steel,R);
box('nt8-terrace-rail-cap',0,top+1.46,Fp-.045,W,.045,.053,steel,R);
for(const x of [-2.95,2.95])for(const z of [Fp-.2,1.2,-5.95])box('nt8-roof-metal-post',x,top+.09,z,.12,2.28,.11,steel,R);
const RF=group('nt8-corrugated-roof',R);box('nt8-long-silver-roof',0,top+2.35,-.03,W+.24,.13,Dep+.23,roof,RF);
for(let i=0;i<37;i++)box('nt8-roof-raised-seam',-3.19+i*.177,top+2.48,-.03,.035,.039,Dep+.19,'#b3babc',RF);
box('nt8-dark-corrugated-roof-fascia',0,top+2.26,Fp+.13,W+.24,.23,.10,'#757f82',RF);
if(context){const N=group('nt8-neighbor-context');N.userData.isHall=false;box('nt8-left-brown-brick-neighbor',-W/2-2.9,0,0,5.8,8.6,Dep,'#906e61',N);box('nt8-right-tiled-neighbor',W/2+3.1,0,0,6.2,9.8,Dep,'#77746f',N);for(let f=1;f<=2;f++){box('nt8-right-dark-window',W/2+3.1,3.6+(f-1)*3.0,Fp+.12,4.9,1.75,.11,'#505d62',N);box('nt8-right-air-conditioner',W/2+4.7,3.32+(f-1)*3.0,Fp+.35,.83,.49,.45,'#d0d2cc',N)}box('nt8-public-sidewalk',0,-.10,Fp+.52,W+12,.10,1.03,'#a7a6a0',N);box('nt8-public-road',0,-.15,Fp+4.4,W+15,.06,7.2,'#646c6d',N);for(const z of [Fp+4.45,Fp+4.60])box('nt8-road-yellow-centerline',0,-.083,z,W+15,.015,.055,'#e0b96a',N)}
return {s,mats:[...m.values()]};
}
