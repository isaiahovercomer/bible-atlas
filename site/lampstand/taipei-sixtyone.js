import * as T from '../vendor/three/three.module.min.js'
// Public east/northeast-side frontage, 2025-03 street view and 2023-04 sign close-up.
export function taipeiSixtyone(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),tan='#ac7966',light='#c3917d',gray='#a3a8a7',glass='#5f91ab',dark='#343e42',blue='#2955a0',white='#f0f0e9';
 s.userData={sharedHost:true,registeredFloors:14,hallFloor:-1,publicEntranceVerified:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-03'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function cylinder(n,x,y,z,r,h,c,p=s){const q=new T.Mesh(new T.CylinderGeometry(r,r,h,24),mat(c));q.name=n;q.position.set(x,y+h/2,z);p.add(q);return q}
 const tiles=new Map();
 function textured(c,w,h,block=false){
  if(typeof document==='undefined')return mat(c);
  const key=[c,w,h,block].join(':');if(tiles.has(key))return tiles.get(key);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),n=block?8:24,step=256/n;
  g.fillStyle=block?'#97a5a2':'#846a60';g.fillRect(0,0,256,256);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=block?['#b3c6c1','#aabbb8','#bac8c5'][((i*7+j*3)%3)]:['#bc8e7a','#ba8a76','#b88976','#c19681'][(i*7+j*3)%4];g.fillRect(i*step+.5,j*step+.5,step-1,step-1)}
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/(block?2.0:2.4),h/(block?2.0:2.4));const o=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,o);return o
 }
 function wall(n,x,y,z,w,h,d,p=s){const q=box(n,x,y,z,w,h,d,tan,p);q.material=textured(tan,w,h);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,rot=0){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*300);cv.height=Math.max(128,h*300);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.88/(vertical?1:t.length),cv.height*.87/(vertical?t.length:1)))+'px "BTM Kai","Microsoft JhengHei",serif';if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.94);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.rotation.y=rot;q.userData.text=t;p.add(q);return q}
 const W=24,D=22,F=11,H=46.6,P=group('t61-shared-host');P.userData.isHall=false;
 wall('t61-low-podium',0,0,0,W,7.0,D,P);wall('t61-tower-mass',-1.1,7,-2.2,16.8,H-7,17.6,P);
 wall('t61-brick-spine',-.9,7,6.75,4.6,H-7,.95,P);
 cylinder('t61-rounded-left-brick-column',-9.2,7,5.45,1.13,H-7,tan,P);
 cylinder('t61-rounded-right-brick-column',7.2,7,6.4,.83,H-7,tan,P);
 for(let i=0;i<12;i++){const y=7.15+i*3.27;
  for(const [x,w] of [[-5.4,3.6],[3.1,2.4],[5.5,1.6]]){box('t61-blue-upper-glazing',x,y+.26,6.64,w,2.35,.18,i%4===1?'#86aeb8':glass,P);box('t61-upper-horizontal-sill',x,y+.12,6.81,w+.12,.16,.23,gray,P);box('t61-upper-mullion',x,y+.22,6.78,.075,2.4,.07,gray,P)}
  const slab=box('t61-projecting-balcony-slab',3.5,y+.06,7.5,2.82,.24,1.7,gray,P);box('t61-angled-balcony-parapet',3.5,y+.3,8.30,2.75,.92,.13,gray,P);
  for(let j=0;j<5;j++)box('t61-balcony-rails',2.36+j*.53,y+1.20,8.31,.045,.38,.06,'#d0d5d2',P);
  const band=cylinder('t61-curved-window-band',-9.2,y+.96,5.45,1.145,.74,glass,P);
 }
 wall('t61-flat-roof-outline',-1.1,H-.19,-2.2,16.8,.30,17.6,P);
 const B=group('t61-curved-glass-blocks',P);
 wall('t61-left-arched-brick-frame',-7.75,0,F+.20,8.40,6.6,.5,B);
 for(const [y,h] of [[.38,2.67],[3.63,2.33]]){const q=box('t61-glass-block-field',-7.75,y,F+.51,6.8,h,.10,'#b1c7c0',B);q.material=textured('#b1c7c0',6.8,h,true)}
 cylinder('t61-rounded-podium-corner',-3.2,0,F-.18,1.12,7,light,B);
 wall('t61-brick-glass-horizontal-band',-7.75,3.05,F+.53,6.8,.55,.07,B);
 const C=group('t61-shop-context',P);C.userData.isHall=false;
 box('t61-ground-dark-commercial-window',4.7,.14,F+.25,13.0,2.73,.12,dark,C);
 for(let i=0;i<8;i++)box('t61-ground-blue-glass',-1.2+i*1.65,.20,F+.36,1.45,2.43,.08,'#4b5e61',C);
 box('t61-shared-shop-black-band',1.65,2.94,F+.42,6.8,.70,.20,'#22282a',C);words('t61-commercial-label','McDonald’s',1.65,3.28,F+.53,6.45,.58,'#e9ddbe',C);
 box('t61-red-commercial-stripe',1.65,2.65,F+.55,6.8,.15,.13,'#a13231',C);
 for(let i=0;i<6;i++)box('t61-second-floor-glass',-.95+i*1.9,4.16,F+.30,1.71,1.94,.10,glass,C);
 box('t61-right-blue-commercial-strip',8.8,6.38,F+.48,5.6,.60,.17,blue,C);words('t61-other-commercial-label','元大證券',8.8,6.68,F+.58,5.25,.45,white,C);
 const Q=group('t61-bifacial-scripture-sign');Q.position.set(-7.65,.12,F+1.02);
 box('t61-scripture-sign-core',0,0,0,1.05,3.72,.66,white,Q);
 for(const z of [-.338,.338]){box('t61-blue-head',0,3.02,z,1.05,.70,.018,blue,Q);box('t61-blue-foot',0,0,z,1.05,.53,.018,blue,Q)}
 box('t61-side-blue-head',.535,3.02,0,.018,.70,.66,blue,Q);box('t61-side-blue-foot',.535,0,0,.018,.53,.66,blue,Q)
 words('t61-front-name','台北市召會',0,1.78,.355,.89,2.34,blue,Q,true);
 words('t61-scripture-east','耶穌是主',.55,1.77,0,.60,2.35,blue,Q,true,Math.PI/2);
 words('t61-name-band','第六十一會所',0,.255,.355,.96,.36,white,Q);
 for(const [x,z,r] of [[0,.357,0],[.553,0,Math.PI/2]]){const e=new T.Mesh(new T.TorusGeometry(.22,.016,8,36),mat(white));e.rotation.y=r;e.position.set(x,3.37,z);Q.add(e)}
 const G=group('t61-front-public-plaza');G.userData.isHall=false;
 if(context){box('t61-plaza-red-brick',0,-.15,F+3.40,27,.15,6.4,'#aa7866',G);
  for(let i=0;i<15;i++){const x=-12.1+i*1.72;cylinder('t61-stone-pot',x,0,F+4.9,.58,.67,'#898274',G);const shrub=new T.Mesh(new T.IcosahedronGeometry(.68,2),mat('#72974f'));shrub.position.set(x,1.05,F+4.9);shrub.scale.set(1,.66,1);G.add(shrub)}
 }
 return {s}
}
