import * as T from '../vendor/three/three.module.min.js';
// Taipei 48 dated 166 lane hall signage; current gathering address conflict.
export function taipeiFortyeight(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const R=s,W=15.8,D=16,F=D/2,H=22.55,iv='#d3d5d0',gray='#aeb1aa',frame='#aaa69c',glass48='#76888a',rust='#b47558';
s.userData={sharedHost:true,streetEvidenceOnly:true,publicFrontageVerified:true,hallFloor:2,visibleLevels:7,registeredFloors:null,unitVerified:false,publicEntranceVerified:false,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,currentVenueVerified:false,streetDate:'2020-11 / 2022-03',alternateAddress:'重陽路433號2樓'};
const P=group('t48-shared-seven-level-host',R);P.userData.isHall=false;
const TX=new Map();function tiled(n,x,y,z,w,h,d,p=P){let o=box(n,x,y,z,w,h,d,iv,p);if(typeof document!=='undefined'){let k=w+'_'+h;if(!TX.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#969f98';g.fillRect(0,0,256,256);for(let i=0;i<42;i++)for(let j=0;j<20;j++){g.fillStyle=['#d3d6d0','#e0e1dc','#c9cfca','#d8ddd6'][(i*3+j)%4];g.fillRect(i*6.1+.4,j*12.8+.5,5.4,11.8)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.5,w/2.5),Math.max(.5,h/3));TX.set(k,new T.MeshStandardMaterial({map:t,roughness:.89}))}o.material=TX.get(k)}return o}
tiled('t48-masonry-host',0,.05,-.22,W,H-.05,D-.45);
function roundColumn(n,x,y,z,r,h,p=P){let o=new T.Mesh(new T.CylinderGeometry(r,r,h,24),mat('#d4d9d2'));o.position.set(x,y+h/2,z);o.name=n;p.add(o);for(let i=0;i<Math.floor(h/.42);i++){let q=new T.Mesh(new T.TorusGeometry(r+.004,.009,4,32),mat('#aab1ac'));q.rotation.x=Math.PI/2;q.position.set(x,y+.2+i*.42,z);p.add(q)}return o}
function panes(n,x,y,z,w,h,p=P,c=glass48,div=4){let q=group(n,p);for(let j=0;j<div;j++){let xx=x-w/2+(j+.5)*w/div;box('t48-metal-frame',xx,y,z,w/div-.025,h,.083,frame,q);box('t48-glass',xx,y+.075,z+.057,w/div-.135,h-.15,.032,j%3===0?'#596568':j%3===1?c:'#9ab0af',q)}box('t48-window-sill',x,y-.10,z+.087,w+.08,.095,.20,gray,q);return q}
function rail(n,p,x,y,z,w,h){let q=group(n,p);for(let j=0;j<=Math.ceil(w/.23);j++)box('t48-metal-grille-vertical',x-w/2+Math.min(j*.23,w),y,z,.031,h,.04,'#7d8581',q);for(let k=0;k<4;k++)box('t48-metal-grille-horizontal',x,y+k*h/3,z,w,.035,.043,'#7d8581',q);return q}
function curveFace(n,x,y,z,w,h,d,p=P){tiled(n,x,y,z,w-.52,h,d,p);roundColumn('t48-rounded-balcony-edge',x-w/2+.26,y,z,.26,h,p);roundColumn('t48-rounded-balcony-edge',x+w/2-.26,y,z,.26,h,p);}
const Front=group('t48-verified-lane-facing-facade',R);
const Lobby=group('t48-shared-public-lobby',Front);Lobby.userData.isHall=false;
tiled('t48-lobby-left-pier',-6.75,0,F+.02,.54,3.46,.50,Lobby);tiled('t48-lobby-right-pier',-2.77,0,F+.02,.54,3.46,.50,Lobby);
box('t48-common-lobby-opening',-4.75,.40,F-.04,3.27,2.72,.12,'#444c47',Lobby);box('t48-common-lobby-left-glass-door',-5.0,.41,F+.075,1.07,2.20,.10,'#747b75',Lobby);
for(let x of [-6.1,-3.33])for(let i=0;i<3;i++)for(let j=0;j<2;j++){box('t48-common-mailbox',x-.23+j*.45,.57+i*.37,F+.22,.44,.31,.15,'#9b9c91',Lobby);box('t48-mailbox-little-slot',x-.23+j*.45,.72+i*.37,F+.302,.22,.026,.015,'#5a615e',Lobby)}
for(let j=0;j<12;j++)for(let k=0;k<3;k++)box('t48-glass-block-transom',-6.25+j*.265,2.62+k*.24,F+.12,.255,.22,.12,(j+k)%4?'#819391':'#a9b7b0',Lobby);
for(let i=0;i<4;i++){box('t48-common-lobby-step',-4.77,i*.13,F+1.55-i*.32,3.8,.12,1.2-i*.12,'#a9aba1',Lobby);box('t48-yellow-step-edge',-4.77,i*.13+.12,F+2.13-i*.38,3.8,.026,.055,'#d1b34f',Lobby);}
const Ground=group('t48-ground-public-glass-door',Front);Ground.userData.isHall=false;
panes('t48-observed-glass-door',1.55,.52,F+.07,3.74,2.35,Ground,'#4e6a74',4);panes('t48-door-upper-glass',1.55,2.83,F+.07,3.74,.56,Ground,'#5d7476',4);box('t48-door-handle-l',1.40,1.28,F+.18,.04,.52,.05,'#b1a184',Ground);box('t48-door-handle-r',1.67,1.28,F+.18,.04,.52,.05,'#b1a184',Ground);
for(let i=0;i<3;i++)box('t48-ground-stone-entry-step',1.6,i*.17,F+1.26-i*.28,4.0,.16,.94,'#b8b9ae',Ground);
panes('t48-right-ground-window',6.25,.78,F+.05,2.56,1.69,Front,'#818d88',3);rail('t48-right-ground-window-grille',Front,6.25,.78,F+.20,2.50,1.67);
roundColumn('t48-right-white-round-pillar',7.54,0,F+.02,.36,9.27,Front);roundColumn('t48-sign-corner-white-pillar',3.95,.05,F+.38,.31,9.24,Front);
for(let lev=2;lev<=7;lev++){const y=3.53+(lev-2)*3.12;let center=1.5;
 curveFace('t48-center-rounded-tiled-spandrel',center,y,F+.42,5.00,1.04,.58,Front);
 curveFace('t48-right-rounded-tiled-spandrel',6.10,y,F+.46,3.34,1.04,.68,Front);
 tiled('t48-left-planted-balcony-wall',-4.47,y,F+.40,4.66,1.04,.58,Front);
 if(lev===2){panes('t48-second-floor-right-recess-window',6.0,y+1.22,F+.035,2.46,1.62,Front,'#666f6a',3)}
 else {
  const bronze=lev===3||lev===5;
  panes('t48-upper-curved-enclosed-window',center,y+1.04,F+.53,4.87,1.74,Front,bronze?'#70675e':'#90a4a4',5);
  panes('t48-upper-right-enclosed-window',6.08,y+1.04,F+.53,3.18,1.74,Front,lev===3?'#6c6159':'#8d9998',4);
  if(lev===3||lev===7)box('t48-dark-brown-upper-canopy',center,y+2.76,F+.69,5.03,.12,.81,'#68645c',Front)
  if(lev===3)box('t48-right-third-floor-dark-canopy',6.1,y+2.76,F+.66,3.36,.13,.90,'#625e55',Front)
 }
 panes('t48-left-recessed-window-band',-4.47,y+1.08,F+.03,4.30,1.55,Front,'#768481',5);for(let j=0;j<5;j++){let b=j%3;let q=new T.Mesh(new T.IcosahedronGeometry(.32+b*.065,1),mat('#64825c'));q.name='t48-balc-plant';q.position.set(-6.25+j*.89+(lev+j)%3*.08,y+1.05+(lev*j%4)*.08,F+.43);q.scale.set(1.0+(j%3)*.21,.66+(lev+j)%3*.13,.67);if(lev===2||lev===3||lev===6||(j+lev)%3===0)Front.add(q)}
 if(lev>3){box('t48-left-side-window',-7.45,y+1.31,F+.05,.63,1.25,.09,'#728583',Front)}
}
const Sign=group('t48-verified-window-sign-2022',Front);Sign.userData.historicalEvidence=true;let Z=F+.72;box('t48-window-sign-metal-case',1.5,4.57,Z,4.70,2.10,.14,'#b5b9b5',Sign);
box('t48-sign-ivory-glass-center',1.5,4.68,Z+.08,3.47,1.33,.037,'#e7e8e1',Sign);
box('t48-sign-faded-left-panel',-.51,4.69,Z+.087,.50,1.33,.04,'#e2e4df',Sign);box('t48-sign-faded-right-panel',3.51,4.69,Z+.087,.49,1.33,.04,'#d9e0df',Sign);
panes('t48-dark-long-transom',1.50,6.06,Z+.076,3.43,.43,Sign,'#526263',1);
for(let x of [-.80,-.22,1.50,3.22,3.79])box('t48-sign-silver-vertical-frame',x,4.60,Z+.126,.075,2.04,.045,'#aeb3ad',Sign);
for(let y of [4.57,6.01,6.59])box('t48-sign-silver-horizontal-frame',1.5,y,Z+.13,4.68,.066,.045,'#b2b8b2',Sign);
function spaced(n,t,x,y,z,w,h,c,p){let q=group(n,p);q.userData.text=t;let step=w/t.length;for(let i=0;i<t.length;i++)letters(n+'-char',t[i],x-w/2+(i+.5)*step,y,z,step*.91,h,c,q);return q}
const Name=group('t48-name-cn',Sign);Name.userData.text='台北市召會';spaced('t48-name-left','台北市',.60,5.75,Z+.15,1.55,.49,rust,Name);spaced('t48-name-right','召會',2.40,5.75,Z+.15,1.50,.49,rust,Name);
const Num=group('t48-name-number',Sign);Num.userData.text='第四十八聚會所';spaced('t48-number-left','第四十八',.60,5.13,Z+.15,1.60,.42,rust,Num);spaced('t48-number-right','聚會所',2.40,5.13,Z+.15,1.55,.42,rust,Num);
letters('t48-scripture-left','耶穌是主',-.51,5.35,Z+.16,.39,1.20,rust,Sign,true);letters('t48-scripture-right','神愛世人',3.51,5.35,Z+.16,.39,1.20,rust,Sign,true);
const S=group('t48-south-visible-side',R);S.position.x=W/2-.07;S.rotation.y=Math.PI/2;
for(let lev=1;lev<=7;lev++){let y=lev===1?0:3.53+(lev-2)*3.12;panes('t48-side-visible-band',-3.1,y+.85,.13,3.2,1.63,S,'#758783',3);if(lev<=4)rail('t48-side-grille',S,-3.1,y+.85,.25,3.16,1.60);if(lev>=3){box('t48-side-approx-external-ac',-4.3,y+.67,.35,.70,.61,.49,'#b1b8b0',S)}}
const Walk=group('t48-narrow-shared-side-lane',R);Walk.userData.isHall=false;box('t48-side-pavement',W/2+1.72,-.12,.5,3.25,.11,D+1,'#b0b2a9',Walk);box('t48-side-low-planter-wall',W/2+.4,.02,.9,.22,.40,D-2.5,'#b7bdb4',Walk);box('t48-planter-top',W/2+.17,.37,1.0,.30,.18,D-2.8,'#7e916e',Walk);
box('t48-front-gray-paving',0,-.14,F+1.3,W,.13,3.2,'#b3b3aa',R);
const Flag=group('t48-historic-flag-2020',R);Flag.userData.date='2020-11';rod('t48-banner-pole',[2.8,0,F+1.7],[2.8,3.45,F+1.7],.025,'#929b98',Flag);box('t48-white-date-specific-banner',3.23,.32,F+1.75,.78,2.91,.022,'#f7f7f1',Flag);let em=new T.Mesh(new T.TorusGeometry(.22,.014,8,36),mat('#58789b'));em.position.set(3.23,2.97,F+1.77);Flag.add(em);letters('t48-date-banner-emblem','EN',3.23,2.97,F+1.78,.28,.16,'#58789b',Flag);letters('t48-date-banner-red-text','耶穌是主',3.23,1.83,F+1.78,.57,2.05,'#ac4544',Flag,true);Flag.visible=false;
const Roof=group('t48-roof-unverified-detail',R);Roof.userData.isHall=false;box('t48-gray-roof-plane',0,H-.09,0,W,.12,D,'#969c96',Roof);for(let x of [-W/2+.12,W/2-.12])box('t48-roof-low-side-edge',x,H+.03,0,.22,.46,D,'#bdc1b8',Roof);for(let z of [-F+.12,F-.12])box('t48-roof-low-front-edge',0,H+.03,z,W,.46,.24,'#bdc1b8',Roof);
const N=group('t48-neighbor-context',R);N.userData.isHall=false;if(context){let q=group('t48-right-separate-industrial-neighbor',N);box('t48-neighbor-low-white-building',14.1,0,0,5.7,10.0,D,'#c8cdc6',q);box('t48-neighbor-gray-shutter',14.1,0,F+.06,4.9,2.82,.12,'#818983',q);box('t48-neighbor-blue-canopy',14.1,3.02,F+.44,5.50,.16,.94,'#3b75a0',q);panes('t48-neighbor-window',14.1,4.30,F+.05,4.9,1.65,q,'#7a8883',4)}N.visible=false;
return {s}}