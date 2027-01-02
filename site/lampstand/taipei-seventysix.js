import * as T from '../vendor/three/three.module.min.js';
// 2024-09 巷內雙向實景；2020-09 訪客雙照確認一樓牌及有棚燈箱。
export function taipeiSeventysix(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),gray='#8e8c84',stone='#777970',blue='#537887',glass='#677f7e',rust='#78654f',dark='#434745',green='#45695b';
 s.userData={sharedHost:true,hallFloor:1,hostLevels:4,unitBoundaryVerified:false,roofScriptureVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2024-09',visitorPhotoDate:'2020-09',mapCenter:'public address geocode'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.92/(vertical?1:t.length),cv.height*.88/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=12.5,D=14,F=D/2,H=12.4;const current=group('t76-current-exterior');const K=group('t76-shared-host',current);K.userData.isHall=false;
 box('t76-gray-pebble-concrete-building',0,0,0,W,H,D,gray,K);
 for(let j=0;j<4;j++)box('t76-concrete-horizontal-panel-joint',0,2.80+j*3.06,F+.024,W,.024,.02,'#74776e',K);
 for(const x of [-5.95,-2.50,1.10,5.92])box('t76-concrete-vertical-panel-joint',x,0,F+.023,.023,H,.02,'#a2988a',K);
 // West facade upper floor windows: the observed mixed rust cages, white bars and corrugated eaves.
 function cage(n,x,y,z,w,h,depth,c,p){const q=group(n,p);box('t76-cage-recessed-glass',x,y,z+.046,w,h,.07,glass,q);
  for(let i=0;i<=10;i++){const xx=x-w/2+i*w/10;box('t76-cage-vertical-bar',xx,y,z+depth,.026,h,.045,c,q)}
  for(let i=0;i<=7;i++)box('t76-cage-horizontal-bar',x,y+i*h/7,z+depth,w,.028,.039,c,q);
  if(depth>.25){for(const dx of [-w/2,w/2]){for(let i=0;i<4;i++)box('t76-cage-side-bar',x+dx,y,z+i*depth/3,.027,h,.03,c,q);box('t76-cage-side-top',x+dx,y+h,z+depth/2,.045,.04,depth,c,q)}
   box('t76-cage-floor',x,y-.12,z+depth/2,w,.12,depth,c,q);}
  return q;
 }
 for(let j=0;j<3;j++){const y=3.73+j*2.67;
  const a=cage('t76-west-rust-projecting-window',-3.85,y,F+.04,2.35,1.95,.65,rust,K);const b=cage('t76-west-corner-projecting-balcony',2.85,y,F+.04,2.49,2.02,.86,j===1?'#848981':rust,K);
  const c=cage('t76-white-security-window',-.43,y+.12,F+.01,1.82,1.72,.08,'#d1d2c8',K);
  box('t76-corner-brown-awning',2.85,y+2.0,F+.47,2.64,.10,.98,j===1?'#5e625d':'#b39564',b);
  box('t76-west-left-awning',-3.85,y+1.97,F+.40,2.5,.10,.84,'#9d9277',a);
  if(j!==1){box('t76-upper-white-ac',2.55,y+.14,F+.53,.74,.63,.44,'#d1d2c9',b);box('t76-upper-ac-grille',2.55,y+.26,F+.78,.56,.36,.03,'#687570',b)}
 }
 for(let j=0;j<3;j++){const y=3.75+j*2.7;box('t76-south-context-window',W/2+.06,y,.57,.11,1.88,2.38,glass,K);for(let k=0;k<5;k++)box('t76-south-security-horizontal',W/2+.15,y+k*.38,.57,.035,.04,2.36,'#bfc1b7',K);}
 box('t76-top-shared-parapet',0,H-.28,F+.08,W,.28,.23,'#a3a199',K);
 // Ground side blue steel cage and tall gray masonry parapet, not a garage.
 const B=group('t76-blue-ground-grille',current);B.userData.isHall=null;box('t76-gray-ground-side-wall',-2.70,.02,F+.24,7.01,1.40,.45,stone,B);
 box('t76-dark-ground-window',-2.70,1.48,F+.13,7.01,1.53,.12,'#52636a',B);
 for(let i=0;i<11;i++)box('t76-blue-ground-vertical-bar',-6.08+i*.675,1.43,F+.52,.06,1.60,.07,blue,B);
 for(let i=0;i<8;i++)box('t76-blue-ground-horizontal-bar',-2.70,1.44+i*.221,F+.53,7.01,.048,.05,blue,B);
 for(let i=0;i<35;i++)box('t76-gray-corrugated-rain-awning',-6.05+i*.20,3.08,F+.34,.17,.07,.60,'#a3a299',B);
 // Existing common metal double gate and concrete lintel; plaque located on the RIGHT pier.
 const E=group('t76-gate',current);E.userData.isHall=null;const X=3.18;
 box('t76-left-gray-gate-pier',X-1.66,.02,F+.39,.54,2.83,.72,stone,E);box('t76-right-gray-gate-pier',X+1.66,.02,F+.39,.56,2.83,.77,'#696d67',E);box('t76-gray-concrete-gate-lintel',X,2.72,F+.48,4.18,.44,1.07,'#74776d',E);
 box('t76-gate-door-recess',X,.04,F+.03,2.92,2.53,.24,'#494b46',E);box('t76-current-gate-metal',X,.08,F+.24,2.86,2.48,.13,'#817f76',E);box('t76-gate-center-seam',X,.09,F+.323,.025,2.47,.022,'#494d47',E);
 for(const x of [X-.18,X+.19])rod('t76-gate-metal-handle',[x,1.14,F+.37],[x,1.41,F+.37],.025,'#bbbcb0',E);
 // Generic observed green doorplates and notices; no personal names/posted text reproduced.
 for(const [x,y] of [[X-.98,2.28],[X-.98,1.68],[X-.98,.80],[X+.33,1.78],[X+.91,1.77],[X+.68,.59]]){box('t76-green-doorplate',x,y,F+.34,.40,.19,.035,'#7da08c',E);box('t76-white-doorplate-lower',x,y,F+.369,.36,.11,.02,'#d7dbd0',E)}
 for(const [x,y,w,h] of [[X-.34,1.91,.53,.54],[X+.17,1.91,.49,.48],[X+.65,1.91,.37,.51]])box('t76-gate-unreadable-public-notice',x,y,F+.37,w,h,.022,'#c9bdbf',E);
 box('t76-current-intercom',X+1.62,.83,F+.795,.31,.50,.09,'#222b2b',E);for(let i=0;i<5;i++)box('t76-intercom-keypad',X+1.62,.89+i*.057,F+.852,.22,.035,.02,'#8e9491',E);
 const P=group('t76-current-plaque',E);P.userData={isHall:true,photoDate:'2020-09',streetDate:'2024-09',partlyOccluded:true};
 const px=X+1.66,pz=F+.815;box('t76-white-rect-plaque',px,1.48,pz,.46,1.06,.048,'#e7e7df',P);
 for(const x of [px-.20,px+.20])for(const y of [1.52,2.50])box('t76-plaque-screw',x,y,pz+.033,.023,.022,.024,'#767a74',P);
 words('t76-current-plaque-name','台北市召會',px,2.13,pz+.036,.39,.72,'#9b2d34',P,true,'"Microsoft JhengHei",sans-serif');
 words('t76-current-plaque-hall','第七十六會所',px,1.72,pz+.039,.41,.16,'#a13940',P,false);
 words('t76-current-plaque-floor','1-1號一樓',px,1.57,pz+.039,.40,.15,'#a13940',P,false);
 const N=group('t76-adjacent-low-shed',current);N.userData={isHall:false,garageVerified:false};
 if(context){box('t76-adjacent-low-shed-gray-wall',9.08,.02,.98,4.9,2.65,D-1.0,'#8b9189',N);const ar=box('t76-adjacent-green-awning',7.02,2.27,F+.43,4.50,.12,1.83,'#66867f',N);ar.rotation.x=.17;
 box('t76-neighbor-green-tarp-roof',9.08,2.62,0,4.91,.16,D-1,'#40665d',N);
 box('t76-neighbor-silver-utility-case',7.67,.89,F+.57,.72,1.29,.29,'#a3a6a1',N);
 for(let i=0;i<10;i++)box('t76-neighbor-blue-white-tarp-stripe',9.35+i*.22,.07,F+.56,.22,2.40,.065,i%2?'#88a5b0':'#c5c4b9',N);}
 box('t76-narrow-concrete-alley',1,-.06,F+1.24,17,.06,2.5,'#aeb0a7',current);
 // A separate historical close-up, not a reconstructed private interior or exact site position.
 const C=group('t76-historical-detail');C.visible=false;C.userData={photoDate:'2020-09',approximateSpatialRelation:true,isHall:null};
 box('t76-historic-gray-granite-wall',-2.55,0,0,3.35,3.72,.30,'#777a76',C);
 box('t76-historic-porch-ceiling',-.78,3.45,.72,4.0,.22,2.6,'#d2d2c9',C);
 box('t76-historic-silver-lightbox-frame',-.07,2.40,.33,1.85,.90,.27,'#b7bab7',C);
 const face=box('t76-historic-white-lightbox',-.07,2.45,.492,1.72,.80,.035,'#f1eee8',C);face.material=new T.MeshBasicMaterial({color:'#f1eee8'});
 words('t76-historical-lightbox-upper','台北市召會',-.07,2.98,.522,1.60,.30,'#ac282f',C,false,'"Microsoft JhengHei",sans-serif');
 words('t76-historical-lightbox-lower','第七十六會所',-.07,2.64,.522,1.57,.29,'#a33d42',C,false);
 for(let i=0;i<13;i++){const stripe=box('t76-historic-striped-awning',-.89+i*.18,2.31,1.37,.18,.045,1.78,i%2?'#45634c':'#d5cbb3',C);stripe.rotation.x=.17}
 box('t76-historic-wood-screen-back',1.79,.19,.12,2.42,1.71,.12,'#4b4941',C);for(let i=0;i<9;i++)box('t76-historic-wood-horizontal-slat',1.79,.30+i*.18,.23,2.42,.14,.10,'#6c6253',C);box('t76-historic-background-green-cladding',1.93,1.92,-.10,2.35,1.35,.11,'#6f887c',C);box('t76-historic-background-window',2.0,2.15,-.025,1.11,.88,.05,'#525e59',C);for(let i=0;i<5;i++)box('t76-historic-background-security-bar',1.52+i*.24,2.15,.012,.035,.88,.035,'#bfc3b7',C);
 box('t76-historic-tile-pavement',.40,-.04,.89,5.6,.045,3.1,'#b5b2a7',C);
 return {s}
}
