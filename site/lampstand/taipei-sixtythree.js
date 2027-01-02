import * as T from '../vendor/three/three.module.min.js';
// 2021-08 public photos and 2025-02 Street View: same ground-front signage and door.
export function taipeiSixtythree(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),gray='#686a68',silver='#aeb7b5',dark='#343b3c',glass='#697d79',gold='#aa8248',green='#416c57',pink='#b6a2a6',cream='#dcdad0',red='#a7403b';
 s.userData={sharedHost:true,registeredFloors:7,hallFloor:1,shutterUsageVerified:false,publicEntranceVerified:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-02'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 const txs=new Map();
 function stone(n,x,y,z,w,h,d,p=s,c=gray){
  const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const key=[w,h,c].join(':');if(!txs.has(key)){const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle=c;g.fillRect(0,0,256,256);
  for(let i=0;i<20000;i++){const x=(i*37+i*i*3)%256,y=(i*53+i*i*7)%256;g.fillStyle=['#a2a19b','#535653','#898c87','#444743'][i%4];g.globalAlpha=.43;g.fillRect(x,y,1.3,1.15)}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/1.2,h/1.2);txs.set(key,new T.MeshStandardMaterial({map:t,roughness:.88}))}q.material=txs.get(key)}return q
 }
 function words(n,t,x,y,z,w,h,c,p=s){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*240);cv.height=Math.max(128,h*240);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.90/t.length,cv.height*.87))+'px "BTM Kai","Microsoft JhengHei",serif';Array.from(t).forEach((v,i)=>g.fillText(v,(i+.5)*cv.width/t.length,cv.height/2));const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=15,D=17,F=8.5,H=22.4,P=group('t63-shared-host');P.userData.isHall=false;
 stone('t63-shared-seven-floor-mass',0,0,0,W,H,D,P);
 box('t63-smooth-gray-centre-facing',-1.55,3.75,F+.065,5.9,H-3.8,.13,'#8e9295',P);
 for(let i=0;i<6;i++){const y=3.58+i*3.12;for(const [x,w] of [[-5.60,2.55],[-1.75,4.12],[3.65,4.55]]){
  box('t63-recessed-black-window',x,y+.60,F+.11,w,1.80,.10,dark,P);
  for(let j=0;j<3;j++){let xx=x-w/2+(j+.5)*w/3;box('t63-glazing',xx,y+.77,F+.17,w/3-.12,1.57,.07,j===1?'#a1afad':'#657471',P);box('t63-window-mullion',xx-w/6+.02,y+.68,F+.22,.055,1.73,.08,dark,P)}
  box('t63-window-sill',x,y+.56,F+.26,w+.04,.11,.24,gray,P);
  if(x===-1.75){box('t63-panel-joint',x,y+.07,F+.141,5.87,.022,.02,'#5a5d5e',P)}
 }}
 for(let x of [-4.3,1.55])box('t63-smooth-tile-border',x,3.70,F+.15,.045,H-3.7,.025,'#62696c',P);
 box('t63-side-black-louver',7.52,3.15,-3.2,.10,H-3.3,3.25,dark,P);
 for(let i=0;i<45;i++)box('t63-side-louver-rib',7.59,3.16+i*.415,-3.2,.055,.042,3.25,'#7b8280',P);
 const roof=group('t63-roof-canopy-context',P);roof.userData.isHall=false;
 for(const x of [-4.2,3.4]){let q=box('t63-upper-green-canopy',x,H-.18,F+.59,6.10,.12,1.25,'#538c7b',roof);q.rotation.x=-.12;for(let j=0;j<7;j++)box('t63-roof-canopy-rib',x-2.8+j*.92,H-.28,F+.58,.055,.14,1.3,dark,roof)}
 const A=group('t63-front-shared-entry',P);A.userData.isHall=false;
 box('t63-shared-recessed-door',-6.12,.08,F-.02,2.05,2.83,.12,dark,A);box('t63-shared-entry-black-canopy',-6.0,2.72,F+.40,2.55,.37,1.0,'#292e30',A);
 const G=group('t63-ground-public-signed-frontage');
 const lg=group('t63-left-grid-glass',G);lg.position.x=-2.10;
 for(let k=0;k<2;k++){const x=-1.75+k*3.46;box('t63-dark-glass-panel',x,.36,F+.51,3.20,2.58,.12,glass,lg);
 for(let i=0;i<=7;i++)box('t63-silver-grid-vertical',x-1.58+i*.45,.37,F+.62,.055,2.54,.08,silver,lg);
 for(let i=0;i<=7;i++)box('t63-silver-grid-horizontal',x,.37+i*.365,F+.64,3.20,.055,.07,silver,lg);}
 for(let x of [-5.68,-2.1,1.48,7.44])stone('t63-coarse-stone-front-pier',x,0,F+.42,.46,3.22,.65,G,'#777976');
 stone('t63-left-stone-sill',-2.1,0,F+.48,7.16,.36,.56,G);
 const q=group('t63-right-shutter',G);q.position.x=4.40;
 box('t63-shutter-cream',0,.10,F+.58,5.35,2.72,.11,cream,q);
 for(const [y,h,c] of [[.10,.69,green],[.79,.21,pink],[1.00,.29,green],[1.29,.20,pink]])box('t63-shutter-painted-band',0,y,F+.65,5.32,h,.03,c,q);
 for(let i=0;i<25;i++)box('t63-shutter-horizontal-rib',0,.13+i*.107,F+.67,5.33,.015,.025,'#abaeaa',q);
 words('t63-no-parking','請勿停車',0,1.84,F+.70,4.60,.54,red,q);
 box('t63-silver-horizontal-fascia',0,2.87,F+.64,5.56,.77,.34,silver,q);
 words('t63-gold-church-name','台北市召會',.05,3.34,F+.824,3.94,.38,gold,q);
 words('t63-gold-number','六十三會所',1.03,3.00,F+.824,2.10,.25,gold,q);
 const emblem=new T.Mesh(new T.TorusGeometry(.26,.039,8,42),mat(gold));emblem.position.set(-2.27,3.27,F+.83);q.add(emblem);
 const canopy=new T.Mesh(new T.CylinderGeometry(.58,.58,5.78,32,1,true,0,Math.PI),mat('#648d73'));canopy.name='t63-green-arched-awning';canopy.rotation.z=Math.PI/2;canopy.position.set(0,3.63,F+.64);q.add(canopy);
 box('t63-fluorescent-strip',0,3.57,F+1.15,4.80,.10,.14,cream,q);
 const C=group('t63-public-lane');C.userData.isHall=false;if(context){box('t63-lane-gray-paving',0,-.13,F+2.10,15,.12,4.1,'#a4a5a0',C);box('t63-red-curb-line',0,-.015,F+3.21,15,.018,.15,red,C)}
 return {s}
}
