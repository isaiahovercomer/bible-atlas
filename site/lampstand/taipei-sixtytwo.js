import * as T from '../vendor/three/three.module.min.js';
// Public northern facade and both projecting scripture faces, 2025-04 Google Street View.
export function taipeiSixtytwo(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),tile='#85867b',glass='#5c6260',metal='#c0c1bb',red='#bd3c38',blue='#233b78',white='#f3f0e9',green='#44735d',dark='#393e3c';
 s.userData={sharedHost:true,registeredFloors:12,hallFloor:2,unitVerified:false,publicEntranceVerified:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-04'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 const txs=new Map();
 function wall(n,x,y,z,w,h,d,p=s){const q=box(n,x,y,z,w,h,d,tile,p);if(typeof document!=='undefined'){const key=w+':'+h;if(!txs.has(key)){const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle='#656b64';g.fillRect(0,0,256,256);for(let i=0;i<19;i++)for(let j=0;j<24;j++){g.fillStyle=['#919388','#8b8e82','#85887d','#9a9b91'][(i*7+j*3)%4];g.fillRect(i*13.47+.4,j*10.67+.4,12.6,9.9)}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/2,h/2);txs.set(key,new T.MeshStandardMaterial({map:t,roughness:.88}))}q.material=txs.get(key)}return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,rot=0){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*180);cv.height=Math.max(128,h*210);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.91/(vertical?1:t.length),cv.height*.85/(vertical?t.length:1)))+'px "BTM Kai","Microsoft JhengHei",serif';if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.95);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.rotation.y=rot;q.userData.text=t;p.add(q);return q}
 const P=group('t62-host');P.userData.isHall=false;
 const W=32,D=21,F=D/2,H=38.1;
 wall('t62-twelve-floor-mass',0,3.6,0,W,H-3.6,D,P);
 box('t62-ground-recessed-core',0,0,-.9,W-.5,3.65,D-1.8,dark,P);
 function arch(x,y,w,h,p=P,n='t62-arched-window'){
  const sh=new T.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h*.52);sh.quadraticCurveTo(w*.31,h*.98,0,h);sh.quadraticCurveTo(-w*.31,h*.98,-w/2,h*.52);sh.closePath();
  const q=new T.Mesh(new T.ShapeGeometry(sh,16),mat(glass));q.name=n;q.position.set(x,y,F+.03);p.add(q);for(let k=0;k<5;k++)box('t62-arched-window-vertical-mullion',x-w/2+.15+k*(w-.3)/4,y+.06,F+.075,.065,h*.61,.1,metal,p);box('t62-arched-window-horizontal-rail',x,y+.55,F+.1,w-.2,.06,.12,metal,p);return q
 }
 const F2=group('t62-second-floor-public-front',P);F2.userData.isHall=false;
 for(const x of [-11.8,-5.2,2.6,10.4])arch(x,3.86,6.15,2.4,F2);
 for(let i=0;i<10;i++){const y=6.5+i*3.09;
  for(const x of [-12,-5.0,2.7,10.4]){
   const arc=(x===-5||x===2.7)&&i%3!==0;
   if(arc){arch(x,y+.45,4.35,2.2,P);box('t62-projected-balcony-sill',x,y+.28,F+.65,4.48,.22,1.25,tile,P);for(let j=0;j<11;j++)box('t62-balcony-guard',x-2.04+j*.405,y+.50,F+1.26,.055,.91,.09,i%4?metal:'#b28f84',P);box('t62-balcony-horizontal',x,y+1.39,F+1.26,4.32,.07,.12,metal,P)}
   else {box('t62-flat-window',x,y+.67,F+.06,4.25,1.80,.10,glass,P);for(let j=0;j<4;j++)box('t62-window-mullion',x-2.05+j*1.35,y+.67,F+.12,.07,1.77,.10,metal,P);if(i===0||i===3||i===7){box('t62-cage-bottom',x,y+.48,F+.58,4.4,.13,1.02,metal,P);for(let j=0;j<13;j++)box('t62-cage-wire',x-2.10+j*.35,y+.58,F+1.08,.045,1.6,.05,metal,P);box('t62-cage-top',x,y+2.18,F+.58,4.4,.09,1.02,metal,P)}}
   if((i===0||i===4)&&x!==2.7){let q=box('t62-green-window-awning',x,y+2.59,F+.74,4.75,.10,1.50,green,P);q.rotation.x=.09;for(let j=0;j<6;j++)box('t62-green-awning-rib',x-2.24+j*.89,y+2.50,F+.75,.05,.05,1.5,green,P)}
  }
 }
 wall('t62-roof-parapet',0,H-.15,0,W,.42,D,P);
 const G=group('t62-supermarket',P);G.userData.isHall=false;
 box('t62-blue-store-fascia',-7.5,2.84,F+.36,14.6,.92,.32,blue,G);words('t62-pxmart','PX MART 全聯福利中心',-7.5,3.30,F+.54,14.1,.80,white,G);
 for(let j=0;j<7;j++)box('t62-supermarket-dark-glass',-13.7+j*2.02,.03,F-.75,1.86,2.74,.09,'#504b44',G);
 for(let x of [-11.7,-.3]){box('t62-white-arcade-column',x,0,F+.04,.82,2.84,1.04,white,G);box('t62-blue-column-base',x,0,F+.05,.87,.13,1.09,blue,G)}
 const A=group('t62-right-business-context',P);A.userData.isHall=false;
 box('t62-furniture-green-band',2.25,2.83,F+.37,4.7,.80,.25,'#32664e',A);words('t62-furniture-name','中日辦公家具',2.25,3.22,F+.51,4.48,.64,white,A);
 box('t62-clinic-bluegray-band',7.2,2.83,F+.37,5.1,.80,.25,'#78919b',A);words('t62-clinic-name','寶生堂中醫診所',7.2,3.22,F+.51,4.78,.64,white,A);
 for(let x of [1.1,3.1,5.1,7.1,9.1])box('t62-recessed-shared-business-window',x,.1,F-.75,1.75,2.60,.08,'#3b403f',A);
 box('t62-recessed-shared-passage-candidate',5.15,0,F-.79,1.85,2.65,.14,'#333735',A);
 box('t62-right-white-shop-fascia',12.5,2.78,F+.38,6.0,1.05,.25,white,A);box('t62-right-orange-awning',12.5,2.52,F+.7,5.9,.18,.75,'#aa765b',A);words('t62-right-shop-label','50:50',12.5,3.3,F+.53,3.3,.66,'#a4673d',A);
 for(let x of [10.6,12.5,14.4])box('t62-right-shop-glass',x,.15,F-.68,1.72,2.23,.09,glass,A);
 const Q=group('t62-church-signs');Q.userData.isHall=true;
 box('t62-white-horizontal-sign',-5.6,3.91,F+.48,4.35,1.04,.22,white,Q);words('t62-horizontal-church-name','台北市召會',-5.6,4.43,F+.60,4.02,.83,red,Q);
 box('t62-red-horizontal-sign',-1.53,3.91,F+.48,3.8,1.04,.22,red,Q);words('t62-horizontal-shared-number','第62/82聚會所',-1.53,4.43,F+.60,3.69,.81,white,Q);
 box('t62-projecting-white-sign',.54,4.14,F+1.01,.34,3.05,1.13,white,Q);
 words('t62-east-scripture','神愛世人',.349,5.665,F+1.02,1.03,2.85,red,Q,true,-Math.PI/2);
 words('t62-west-scripture','神愛世人',.731,5.665,F+1.02,1.03,2.85,red,Q,true,Math.PI/2);
 const C=group('t62-public-sidewalk');C.userData.isHall=false;if(context){box('t62-red-sidewalk',0,-.14,F+2.64,32,.14,5.1,'#b78279',C);box('t62-red-curb',0,-.04,F+5.18,32,.10,.18,red,C)}
 return {s}
}
