import * as T from '../vendor/three/three.module.min.js';
// New Taipei 34: dated exterior of shared commercial host; 3F hall only.
export function newtaipeiShehou(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#a5a5a2';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c9c9c6','#c1c2be','#d1d1cb'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='sh-horizontal-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.90,cv.width*.91/t.length))+'px DFKai-SB,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);q.userData.approximate=true;q.add(new T.Mesh(new T.TorusGeometry(r,.014,8,44),mat(ink)));for(let k of [-1,1])rod('sh-abstract-emblem-stroke',[-r*.64,-k*r*.64,.01],[r*.64,k*r*.64,.01],.012,ink,q);return q}





const W=27,Dep=15,F=Dep/2,H=19.0,wall='#c7c7bf',window='#4d5d61',frame='#c1c7be',ruby='#ad3e3e',paper='#eee9d9',roof='#92544b',awning='#343b3b';
s.userData={documentedHallFloor:3,registeredFloors:null,visibleLevels:6,unitVerified:false,publicFrontageVerified:true,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2024-02 / 2019-01 / 2026-08',historicalAcquisition:'37 and 39 third floors, 2018 report; current 39 occupancy unverified'};
let host=group('sh-shared-host');host.userData.isHall=false;
function tiled(n,x,y,z,w,h,d,p=host){let o=box(n,x,y,z,w,h,d,wall,p);o.material=tile(wall,w,h);return o}
function win(n,x,y,z,w,h,p,cols=2,cage=false){let q=group(n,p);box('sh-glass',x,y,z,w,h,.06,window,q);for(let k=0;k<=cols;k++)box('sh-window-vertical',x-w/2+k*w/cols,y,z+.05,.055,h,.055,frame,q);for(let yy of [y,y+h*.52,y+h-.04])box('sh-window-horizontal',x,yy,z+.055,w,.05,.05,frame,q);if(cage){let c=group('sh-caged-window',q);for(let k=0;k<12;k++)box('sh-grille-vertical',x-w/2+k*w/11,y-.02,z+.32,.028,h+.08,.025,'#aeb9af',c);for(let yy of [y,y+h*.45,y+h])box('sh-grille-horizontal',x,yy,z+.32,w,.038,.032,'#aeb9af',c);box('sh-green-cage-top',x,y+h+.08,z+.16,w+.13,.08,.39,'#76958b',c)}return q}
function shell(n,x,w){let q=group(n,host);q.userData.isHall=false;tiled('sh-tile-core',x,0,0,w,H,Dep,q);return q}
const A=shell('sh-37-host',-5.9,15.2),B=shell('sh-39-host',7.8,12.2);
for(let side of [A,B]){let isB=side===B,cx=isB?7.8:-5.9,ww=isB?12.2:15.2;
for(let i=1;i<6;i++){let y=i*3.05+.55;for(let k=0;k<(isB?3:4);k++){let x=cx-ww/2+(k+.5)*ww/(isB?3:4);win('sh-lane-window',x,y,F+.06,ww/(isB?3:4)-.46,1.48,side,3,i===4||i===5&&isB);}tiled('sh-floor-sill',cx,y-.18,F+.14,ww,.13,.13,side)}
box('sh-roof-edge',cx,H-.14,0,ww+.25,.25,Dep+.24,'#a6a6a0',side);box('sh-red-metal-roof',cx,H+.08,.05,ww+.18,.95,Dep+.12,roof,side);for(let k=0;k<Math.floor(ww/.35);k++)box('sh-roof-metal-rib',cx-ww/2+.15+k*.35,H+.09,F+.14,.035,.94,.035,'#764942',side);box('sh-roof-overhang',cx,H+1.03,0,ww+.45,.11,Dep+.45,'#666a66',side)}
let right=group('sh-fude-road-facing',B);right.position.set(13.97,0,0);right.rotation.y=Math.PI/2;
for(let i=1;i<6;i++){let y=i*3.05+.46;for(let k=0;k<4;k++){let x=-Dep/2+(k+.5)*Dep/4;win('sh-road-square-window',x,y,.06,2.12,1.56,right,2,i===5);if((k+i)%4===0)box('sh-aircon',x+.35,y-.18,.31,.65,.55,.46,'#b1b4a9',right)}}
box('sh-shared-road-roof-edge',0,H-.08,.12,Dep,.13,.18,'#a4a49f',right);
let rear=group('sh-unverified-rear',host);rear.rotation.y=Math.PI;rear.position.z=-F-.01;rear.userData.approximate=true;box('sh-unconfirmed-rear-wall',0,0,0,W,H,.05,wall,rear);
let leftShop=group('sh-37-commercial-front',A);leftShop.userData.isHall=false;
box('sh-37-historical-dark-store',-6.5,.03,F+.10,11.4,2.65,.10,'#4b5351',leftShop);for(let j=0;j<6;j++)box('sh-37-store-piers',-11.8+j*2.12,0,F+.18,.12,2.85,.20,'#a6a9a1',leftShop);
for(let j=0;j<5;j++){let x=-10.7+j*2.12;box('sh-store-dark-glazing',x,.12,F+.18,1.92,2.54,.06,'#454d4a',leftShop)}
box('sh-37-store-awning',-6.50,2.68,F+.45,11.5,.14,.90,'#5e6865',leftShop);
let seam=group('sh-historical-central-window-shaft',host);seam.userData.approximate=true;tiled('sh-shaft-tile-strip',1.05,3.02,F+.23,2.25,H-3.1,.33,seam);for(let i=1;i<6;i++)win('sh-central-dark-window',1.05,i*3.05+.52,F+.42,1.43,1.62,seam,2);
let entry=group('sh-shared-entry',host);entry.userData.historicalEvidence='2018 weekly schematic shared public access; present door shape approximate';
box('sh-entry-shadow',1.05,0,F+.06,2.6,2.75,.07,'#464948',entry);box('sh-entry-metal-frame',1.05,0,F+.11,2.50,2.68,.08,'#9b9c92',entry);box('sh-entry-dark-opening',1.05,.1,F+.18,2.32,2.46,.06,'#515b5b',entry);for(let x of [-.05,1.05,2.15])box('sh-shared-frame',x,.1,F+.23,.06,2.5,.06,'#adb3aa',entry);
box('sh-entry-historical-access-belt',1.05,2.65,F+.19,2.8,.26,.26,'#8d9590',entry);
// 39/230 corner commercial tire store: independent, not part of hall.
let tire=group('sh-tire-store',B);tire.userData.isHall=false;
function tireElevation(p,x,z,w){box('sh-tire-red-white-belt',x,2.62,z,w,.62,.16,ruby,p);box('sh-tire-white-band',x-w*.17,2.62,z+.10,w*.58,.62,.05,'#dadbd3',p);letters('sh-tire-shop-text','BRIDGESTONE',x-w*.17,2.94,z+.14,w*.55,.46,'#343b3b',p);for(let i=0;i<3;i++){let cx=x-w/2+(i+.5)*w/3;box('sh-tire-shutter-dark',cx,.04,z-.06,w/3-.28,2.55,.12,'#626563',p);for(let k=0;k<15;k++)box('sh-shutter-rib',cx,.1+k*.16,z+.015,w/3-.34,.024,.03,'#444c4b',p);box('sh-red-shop-column',cx-w/6,0,z+.18,.28,2.66,.28,'#8d4645',p)}box('sh-tire-metal-awning',x,2.49,z+.65,w+.35,.10,1.50,awning,p);box('sh-tire-ad-field',x,3.30,z+.09,w-.4,1.7,.14,'#383334',p);for(let k=0;k<4;k++)box('sh-ad-abstract-block',x-w*.36+k*w*.24,3.49,z+.18,w*.15,.75,.03,['#b9a082','#79716b','#bbbdb4','#995449'][k],p)}
tireElevation(tire,7.8,F+.24,11.9);let tireSide=group('sh-tire-road-context',tire);tireSide.position.set(14,0,0);tireSide.rotation.y=Math.PI/2;tireElevation(tireSide,0,.24,14.7);
box('sh-dark-projecting-canopy',7.8,10.3,F+.62,10.1,.5,1.18,awning,B);
for(let k=0;k<12;k++)box('sh-canopy-grid',3+k*.86,10.34,F+1.23,.045,.45,.045,'#575b5b',B);
let signs=group('sh-hall-public-signs',s);
box('sh-2026-horizontal-red',7.8,5.32,F+.19,11.9,.94,.13,ruby,signs);
letters('sh-horizontal-scripture','神愛世人　耶穌是主',7.8,5.78,F+.28,11.65,.71,paper,signs);
let projecting=group('sh-corner-sign-frame',signs);projecting.position.set(14.85,5.05,F+.35);projecting.rotation.y=0;
box('sh-vertical-board-edge',0,0,0,1.25,4.9,.24,'#bdbab0',projecting);box('sh-vertical-red-field',0,.1,.15,1.11,3.87,.03,ruby,projecting);box('sh-vertical-white-emblem',0,3.97,.15,1.11,.86,.03,paper,projecting);letters('sh-vertical-road','新北市召會',0,2.04,.175,1.01,3.73,paper,projecting,true);emblem('sh-road-blue-emblem',0,4.40,.19,.34,'#476184',projecting);
for(let yy of [.30,2.2,4.60,7.4])rod('sh-sign-bracket',[-1.03,yy,0],[-.48,yy,0],.035,'#6b6f6a',projecting);let opposite=group('sh-sign-reverse',projecting);opposite.rotation.y=Math.PI;box('sh-vertical-red-field',0,.1,.15,1.11,3.87,.03,ruby,opposite);box('sh-vertical-white-emblem',0,3.97,.15,1.11,.86,.03,paper,opposite);letters('sh-vertical-lane','新北市召會',0,2.04,.175,1.01,3.73,paper,opposite,true);emblem('sh-lane-blue-emblem',0,4.40,.19,.34,'#476184',opposite);
box('sh-other-company-yellow-sign',0,5.2,0,1.15,3.3,.22,'#d0b755',projecting);box('sh-other-company-blue-top',0,8.0,.13,1.15,.48,.04,'#527292',projecting);box('sh-other-company-blue-top',0,8.0,-.13,1.15,.48,.04,'#527292',projecting);letters('sh-commercial-top-logo','TOP',0,8.24,.17,1.06,.42,'#e7e7d8',projecting);letters('sh-commercial-top-logo-reverse','TOP',0,8.24,.17,1.06,.42,'#e7e7d8',opposite);
const C=group('sh-neighbor-context',s);C.visible=context;C.userData.isHall=false;box('sh-lane-ground',0,-.07,F+2.6,W+3,.07,4.7,'#b5b5a7',C);box('sh-fude-road',17,-.07,0,5.9,.07,Dep+5,'#a5a7a0',C);box('sh-left-neighbor',-17.3,0,-.6,6.2,20.5,Dep-1,'#adaea8',C);
return {s,w:W,d:Dep,h:H+1.1,footprint:[W,Dep]};
}
