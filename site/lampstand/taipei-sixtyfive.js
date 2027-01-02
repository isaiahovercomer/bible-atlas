import * as T from '../vendor/three/three.module.min.js';
// 2025-04 from 4 and 9 lane 34: 1/2F shared frontage and left scripture sign.
export function taipeiSixtyfive(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),green='#789b94',muted='#657f79',metal='#b7bbb2',dark='#232b2e',white='#e0dfd8',red='#b74a43',gray='#a2a29c';
 s.userData={sharedHost:true,registeredFloors:14,hallFloors:[1,2],publicEntranceVerified:false,unitVerified:false,shutterUsageVerified:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-04'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,rot=0){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*240);cv.height=Math.max(128,h*240);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.91/(vertical?1:t.length),cv.height*.84/(vertical?t.length:1)))+'px "BTM Kai","Microsoft JhengHei",serif';if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.95);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.rotation.y=rot;q.userData.text=t;p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 const W=26,D=24,F=D/2,H=46.8,P=group('t65-shared-host');P.userData.isHall=false;
 box('t65-podium',0,3.77,0,W,6.13,D,'#76807e',P);
 box('t65-recessed-ground-core',0,0,-.95,W-.10,3.77,D-1.90,dark,P);
 box('t65-left-glass-high-rise',-7.2,9.9,-2.4,11.6,H-9.9,19.2,'#8dabae',P);box('t65-right-residential-tower',5.55,9.9,-2.35,13.75,H-9.9,19.3,'#b4b2a7',P);
 for(let i=0;i<11;i++){const y=10.08+i*3.29;box('t65-left-horizontal-reflective-strip',-7.2,y+.22,7.26,11.5,2.75,.16,i%4?'#93aaab':'#789698',P);box('t65-left-strip-seam',-7.2,y+.06,7.37,11.5,.13,.12,'#768b8e',P);
  for(let j=0;j<5;j++)box('t65-left-glazing-joint',-12.65+j*2.25,y+.16,7.38,.074,2.88,.08,metal,P);
  for(const x of [1.2,5.8,10.2]){box('t65-residential-dark-window',x,y+.47,7.36,3.63,2.17,.13,'#49565b',P);box('t65-residential-window-mullion',x,y+.50,7.46,.06,2.09,.06,metal,P)}
  const b=box('t65-rounded-dark-balcony',5.7,y+.08,8.01,5.3,.63,1.65,'#343f42',P);
  for(const x of [3.13,8.27]){const edge=new T.Mesh(new T.CylinderGeometry(.82,.82,.63,20),mat('#343f42'));edge.position.set(x,y+.395,8.01);P.add(edge)}
  box('t65-balcony-cream-band',5.7,y+.02,8.02,5.5,.16,1.77,white,P);
 }
 box('t65-upper-roof-parapet',5.55,H-.1,-2.35,13.75,.32,19.3,gray,P);
 const V=group('t65-green-curtainwall',P);V.userData.isHall=false;
 for(let row=0;row<2;row++)for(let j=0;j<15;j++){const x=-12.12+j*1.72,y=3.73+row*3.05;box('t65-green-tinted-glazing',x,y,F+.04,1.61,2.93,.08,j%3===0?muted:green,V);box('t65-aluminium-upright',x-.85,y-.03,F+.10,.10,3.11,.13,metal,V);box('t65-horizontal-transom',x,y+2.88,F+.11,1.70,.10,.13,metal,V);if(row===1&&j%3===1){const tri=new T.Shape();tri.moveTo(-.12,.11);tri.lineTo(.12,.11);tri.lineTo(0,-.13);tri.closePath();const z=new T.Mesh(new T.ShapeGeometry(tri),mat(red));z.position.set(x,y+1.65,F+.10);V.add(z)}}
 function arch(n,x,z,w,h,p){const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.quadraticCurveTo(w*.37,h*.72,0,h);shape.quadraticCurveTo(-w*.37,h*.72,-w/2,0);shape.closePath();const a=new T.Mesh(new T.ShapeGeometry(shape,48),mat(white));a.name=n;a.position.set(x,3.77,z);p.add(a);
  for(let i=0;i<24;i++){const u=i/24,v=(i+1)/24;const f=t=>h*Math.sin(Math.PI*t);rod(n+'-frame',[x-w/2+u*w,3.77+f(u),z+.06],[x-w/2+v*w,3.77+f(v),z+.06],.054,metal,p)}
  for(let j=1;j<6;j++){const t=j/6;box(n+'-panel-seam',x-w/2+t*w,3.79,z+.035,.026,h*Math.sin(Math.PI*t)*.93,.026,'#999d94',p)}
 }
 const Q=group('t65-public-hall-front');arch('t65-white-main-arch',0,F+.43,8.1,2.25,Q);
 box('t65-white-horizontal-fascia',0,2.88,F+.40,8.10,.89,.26,white,Q);words('t65-main-name','台北市召會第六十五會所',0,3.33,F+.55,7.85,.81,red,Q);
 for(const x of [-4.30,4.28]){box('t65-polished-black-stone-pier',x,0,F+.22,.84,3.82,.65,dark,Q);for(let y of [1.18,2.35])box('t65-stone-horizontal-joint',x,y,F+.55,.82,.035,.03,'#6b7777',Q)}
 const shutter=group('t65-hall-shutter',Q);for(const [x,w] of [[-2.36,3.04],[2.35,2.97]]){box('t65-dark-metal-shutter',x,.13,F-.68,w,2.64,.12,'#414749',shutter);for(let j=0;j<24;j++)box('t65-shutter-slat',x,.16+j*.107,F-.59,w,.021,.025,'#6b7170',shutter)}
 box('t65-narrow-dark-door-candidate',.05,.12,F-.68,1.50,2.65,.13,'#313a3b',Q);box('t65-door-narrow-frame',.05,.17,F-.56,1.28,2.48,.10,'#697373',Q);
 const blade=group('t65-blade',Q);blade.position.set(-4.27,3.82,F+.65);box('t65-white-blade',0,0,0,.36,2.66,.88,white,blade);words('t65-east-scripture','神愛世人',-.19,1.33,0,.82,2.48,red,blade,true,-Math.PI/2);words('t65-west-scripture','神愛世人',.19,1.33,0,.82,2.48,red,blade,true,Math.PI/2);
 const L=group('t65-left-convenience-context',P);L.userData.isHall=false;arch('t65-left-shop-arch',-8.55,F+.43,7.9,2.25,L);
 box('t65-left-store-glazing',-8.6,.12,F-.64,7.55,2.72,.12,'#4f6664',L);for(let j=0;j<5;j++)box('t65-left-door-frame',-12.28+j*1.8,.12,F-.56,.07,2.72,.1,dark,L);
 box('t65-left-blue-vertical',-12.32,3.82,F+.48,.38,2.13,.72,'#4576a8',L);words('t65-left-convenience-label','萊爾富',-12.32,4.86,F+.86,.35,1.94,white,L,true);
 const R=group('t65-right-spa-context',P);R.userData.isHall=false;arch('t65-right-shop-arch',8.53,F+.43,7.9,2.25,R);
 box('t65-yellow-spa-fascia',8.53,2.88,F+.4,7.86,.89,.25,'#d5b953',R);words('t65-spa-commercial-label','金泰利養生館',8.53,3.33,F+.55,7.45,.77,'#a4332e',R);
 box('t65-right-shop-dark-glass',8.53,.12,F-.68,7.68,2.65,.12,'#4b5352',R);box('t65-yellow-spa-blade',4.29,3.82,F+.65,.36,2.80,.88,'#d7bd61',R);words('t65-spa-vertical-label','金泰利養生館',4.49,5.22,F+.66,.81,2.55,'#a4332e',R,true,Math.PI/2);
 const C=group('t65-gray-arcade');C.userData.isHall=false;if(context){box('t65-gray-recessed-walkway',0,-.08,F+.40,26,.10,2.38,'#949a97',C);for(let i=0;i<7;i++)box('t65-walkway-dark-inlay',-11+i*3.5,.026,F+.31,.70,.016,.055,'#555c5e',C)}
 return {s}
}
