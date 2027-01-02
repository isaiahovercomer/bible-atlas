import * as T from '../vendor/three/three.module.min.js';
// 公開立面：2020-12業主照、2025-04雙方向街景；柏克萊大廈為共享主體。
export function taipeiSeventyfive(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),cream='#bcb6a6',stone='#a49d90',brick='#79645f',mortar='#6d5d59',dark='#333a40',glass=['#768e94','#53676d','#9aaba9','#859ba0'],pale='#c8c7b9';
 s.userData={sharedHost:true,hallFloor:2,hostLevels:12,hostBasements:1,unitBoundaryVerified:false,roofScriptureVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2025-04',ownerPhotoDate:'2020-12'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),7),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,color,p=s,stroke=true){let material=new T.MeshBasicMaterial({color});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*220);cv.height=Math.max(128,h*260);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.font='bold '+Math.floor(Math.min(cv.width*.91/t.length,cv.height*.78))+'px "BTM Kai","Microsoft JhengHei",serif';if(stroke){g.strokeStyle='#f4eadb';g.lineWidth=Math.max(2,cv.height*.050);g.strokeText(t,cv.width/2,cv.height/2,cv.width*.97)}g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);if(stroke){g.strokeStyle=color;g.lineWidth=Math.max(1,cv.height*.014);g.strokeText(t,cv.width/2,cv.height/2,cv.width*.97)}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=19.2,D=21,F=D/2,H=38.4,base=4.65;
 const U=group('t75-shared-berkeley-building');U.userData.isHall=false;box('t75-brown-brick-building-core',0,base,0,W,H-base,D,brick,U);box('t75-generic-ground-body',0,0,-.65,W,base,D-1.3,'#646766',U);
 // Fine horizontal red-brown tile courses across the front; upper windows have no assumed interior.
 for(let i=0;i<116;i++)box('t75-horizontal-brick-course',0,base+.05+i*.288,F+.025,W,.012,.02,mortar,U);
 for(const x of [-9.34,-3.16,3.18,9.36])box('t75-upper-vertical-stone-edge',x,11.25,F+.08,.13,H-11.25,.16,stone,U);
 for(let j=0;j<9;j++){
  const y=11.40+j*2.77;
  for(let i=0;i<3;i++){let x=(i-1)*6.25;const b=group('t75-upper-window-bay',U);
   box('t75-upper-dark-wide-frame',x,y+.29,F+.06,5.63,1.87,.15,dark,b);
   for(let k=0;k<4;k++){const xx=x-2.12+k*1.41;box('t75-upper-window-pane',xx,y+.44,F+.16,1.29,1.48,.05,glass[(j+k+i)%4],b);if((j+i+k)%5===0)box('t75-upper-white-curtain',xx,y+.45,F+.19,.68,1.44,.025,'#b4b8ad',b)}
   box('t75-upper-window-sill',x,y+.18,F+.18,5.79,.15,.41,'#5a5551',b);
   if((j+i)%3===1){box('t75-upper-projecting-balcony',x,y+.17,F+.56,5.72,.21,.95,'#756a61',b);for(let k=0;k<18;k++)box('t75-upper-metal-grille',x-2.55+k*.30,y+.40,F+1.02,.027,.68,.034,'#b7b7b1',b);for(const yy of [.41,.99])box('t75-upper-railing-horizontal',x,y+yy,F+1.03,5.35,.04,.05,'#abaea7',b)}
   if((j===6||j===7)&&(i!==2)){const aw=box('t75-upper-tan-sun-awning',x,y+1.86,F+.45,5.47,.13,.74,'#aa997b',b);aw.rotation.x=.14}
   if((j+i)%4===2){box('t75-upper-ac',x+2.1,y+.23,F+.52,.87,.57,.49,'#b7b8ae',b);box('t75-ac-dark-grille',x+2.1,y+.36,F+.78,.63,.29,.04,'#6c7675',b)}
   box('t75-upper-horizontal-band',x,y+2.27,F+.12,5.75,.12,.26,'#615653',b);
  }
 }
 box('t75-broad-stone-belt',0,11.11,F+.14,W,.19,.37,stone,U);
 box('t75-belt-shadow',0,10.87,F+.08,W,.15,.25,'#a49b8d',U);
 box('t75-top-brown-parapet',0,H-.75,F+.06,W,.75,.23,brick,U);
 for(const x of [-7.7,-3.8,.05,3.95,7.8]){box('t75-top-small-pale-window-frame',x,H-1.29,F+.11,2.18,.48,.13,cream,U);box('t75-top-small-window',x,H-1.22,F+.19,1.93,.31,.05,'#7d898b',U)}
 // Lower three pale stone arches with fluted square supports, dark arched upper glazing above brick infills.
 function arch(n,x,y,r,th,z,c,p){const sh=new T.Shape();sh.moveTo(r,0);sh.absarc(0,0,r,0,Math.PI,false);sh.lineTo(-r+th,0);sh.absarc(0,0,r-th,Math.PI,0,true);sh.closePath();const q=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:false,curveSegments:48}),mat(c));q.name=n;q.position.set(x,y,z);p.add(q);return q}
 function archglass(x,y,r,p){const sh=new T.Shape();sh.moveTo(-r,0);sh.lineTo(r,0);sh.absarc(0,0,r,0,Math.PI,false);sh.closePath();const q=new T.Mesh(new T.ShapeGeometry(sh,48),mat('#62767a'));q.position.set(x,y,F+.11);p.add(q);for(let i=0;i<5;i++){const off=(i-2)*r*.40;const h=Math.sqrt(r*r-off*off);box('t75-arch-dark-vertical-mullion',x+off,y,F+.145,.052,h,.05,'#393e41',p)}box('t75-arch-horizontal-transom',x,y+.44,F+.17,2*r-.13,.065,.065,'#333c3e',p)}
 for(const x of [-6.2,0,6.2]){
  const B=group('t75-cream-arched-bay',U);archglass(x,8.25,2.52,B);arch('t75-cream-outer-arch',x,8.24,2.96,.29,F+.18,cream,B);arch('t75-cream-middle-arch',x,8.24,2.66,.15,F+.26,stone,B);
  for(const dx of [-2.85,2.85]){box('t75-fluted-pale-pilaster',x+dx,base,F+.17,.40,3.72,.28,cream,B);for(const d of [-.12,0,.12])box('t75-pilaster-flute',x+dx+d,base+.03,F+.32,.028,3.61,.045,'#a19b8f',B);box('t75-pilaster-capital',x+dx,8.00,F+.31,.67,.22,.34,stone,B);box('t75-pilaster-capital-pale',x+dx,8.22,F+.31,.73,.16,.34,cream,B)}
 }
 const Q=group('t75-public-hall-frontage');Q.userData={isHall:true,verifiedPhoto:'2020-12',streetDate:'2025-04'};
 function window(x,p){box('t75-cream-rect-window-case',x,4.79,F+.11,4.9,2.37,.15,cream,p);box('t75-window-glass-dark',x,4.97,F+.22,4.58,2.02,.05,'#687b7c',p);
  for(let k=0;k<18;k++){const xx=x-2.11+k*.247;box('t75-vertical-curtain-fold',xx,5.03,F+.25,.239,1.90,.03,(x===-6.2&&k>3&&k<14)?['#737e7b','#798481','#858f89'][k%3]:['#9ca29b','#a5aaa2','#aeb1aa'][k%3],p)}
  return p;
 }
 window(-6.2,Q);window(0,Q);const R=group('t75-third-bay-no-sign',U);R.userData.isHall=null;window(6.2,R);
 for(const x of [-8.23,-4.05,-2.18,-.05,2.11,4.18,8.23])box('t75-window-pale-mullion',x,4.88,F+.32,.085,2.12,.08,pale,x>3?R:Q);
 words('t75-current-name-upper','台北市召會',-5.75,6.72,F+.405,3.05,.53,'#8c212a',Q);
 words('t75-current-name-lower','七十五會所',-5.75,6.18,F+.405,3.05,.53,'#8c212a',Q);
 words('t75-current-scripture-left','神愛世人',-.87,6.72,F+.405,1.84,.38,'#8c212a',Q);words('t75-current-scripture-right','耶穌是主',1.24,6.72,F+.405,1.84,.38,'#8c212a',Q);
 const logo=group('t75-circular-emblem',Q),cx=-7.77,cy=6.54;const disc=new T.Mesh(new T.CircleGeometry(.37,48),mat('#e5e3d9'));disc.position.set(cx,cy,F+.35);logo.add(disc);logo.userData={photoVerified:true,schematic:true};
 for(let i=0;i<32;i++){const a=i*Math.PI/16,b=(i+1)*Math.PI/16;rod('t75-emblem-red-rim',[cx+.34*Math.cos(a),cy+.34*Math.sin(a),F+.365],[cx+.34*Math.cos(b),cy+.34*Math.sin(b),F+.365],.014,'#a15052',logo)}
 for(const k of [-1,1])rod('t75-emblem-red-diagonal',[cx-.21,cy-.21*k,F+.38],[cx+.21,cy+.21*k,F+.38],.012,'#a15052',logo);for(const [t,dx,dy] of [['EN',0,.22],['T',-.23,0],['Ω',.23,0],['Σ',0,-.22]])words('t75-emblem-visible-letter',t,cx+dx,cy+dy,F+.39,.15,.12,'#9b3c43',logo,false);
 // Ground floor fascia is a defaced empty commercial frame, not a hall sign.
 const E=group('t75-shared-entry');E.userData.isHall=null;
 box('t75-ground-empty-white-fascia',0,3.22,F+.23,W,1.32,.43,'#c4c5c1',E);box('t75-empty-fascia-dark-blue-border',0,4.50,F+.5,W,.08,.14,'#3f627e',E);
 for(let i=0;i<35;i++)box('t75-fascia-empty-grid-vertical',-9.45+i*.55,3.24,F+.48,.018,1.23,.025,'#8a8c85',E);for(let i=0;i<4;i++)box('t75-fascia-empty-grid-horizontal',0,3.29+i*.36,F+.50,W,.024,.024,'#888d89',E);
 for(let i=0;i<10;i++){const x=-8.8+i*1.86;rod('t75-empty-fascia-loose-cable',[x,4.31,F+.53],[x+.40,3.47+(i%3)*.16,F+.53],.013,'#666b66',E)}
 for(const x of [-9.02,-3.25,3.3,9.0])box('t75-light-gray-arcade-column',x,.03,F+.20,.94,3.20,.48,'#c3c5c0',E);
 box('t75-left-entry-recess',-6.18,.03,F-.53,4.95,3.11,.13,'#303333',E);
 box('t75-left-entrance-step',-6.04,.03,F-.07,4.65,.17,.94,'#72746f',E);
 box('t75-left-entry-dark-door',-6.41,.20,F-.30,2.52,2.79,.09,'#343b3b',E);
 box('t75-shared-notice-board',-4.16,1.01,F+.07,.96,1.49,.13,'#b0b1a5',E);
 words('t75-entry-notice-heading','佈告欄',-4.15,2.36,F+.16,.72,.25,'#434947',E,false);
 box('t75-address-81',-6.61,2.13,F-.21,.42,.26,.035,'#81a08d',E);
 words('t75-address-81-text','81',-6.61,2.26,F-.185,.35,.17,'#eef3e3',E,false);
 const S=group('t75-middle-shop-shutter');S.userData.isHall=false;box('t75-middle-black-metal-shutter',0,.13,F-.13,5.45,2.93,.13,'#42494a',S);
 for(let i=0;i<21;i++)box('t75-shutter-ribs',0,.18+i*.135,F-.041,5.4,.022,.035,'#69716f',S);
 const G=group('t75-unconfirmed-right-recess');G.userData={isHall:false,garageVerified:false};box('t75-right-dark-recess',6.25,.02,F-.43,4.88,3.13,.10,'#333739',G);box('t75-right-recess-floor',6.25,.013,F-.03,4.95,.04,1.64,'#666c67',G);
 const N=group('t75-independent-neighbors');N.userData.isHall=false;if(context){
  box('t75-left-pale-tile-neighbor',-13.2,0,-.2,7.1,H-.8,D-.4,'#bfc0b6',N);box('t75-right-pale-tile-neighbor',13.5,0,-.1,7.5,H-1.8,D-.2,'#c2c2b8',N);
  for(const x of [-13.3,13.5])for(let j=0;j<11;j++){const y=4.96+j*2.75;box('t75-context-window-frame',x,y,F+.08,5.8,1.53,.14,'#85908e',N);box('t75-context-window',x,y+.14,F+.18,5.45,1.24,.07,'#6c8588',N)}
  box('t75-left-neighbor-mpm-board',-13.1,5.57,F+.35,6.9,.76,.25,'#dfded5',N);words('t75-independent-mpm-name','MPM 數學',-13.1,5.94,F+.50,5.45,.59,'#39745b',N,false);
  box('t75-left-fitness-ground-fascia',-13.1,2.55,F+.30,6.9,.62,.30,'#777b7a',N);words('t75-independent-fitness-name','Wo FITNESS',-13.1,2.86,F+.47,5.45,.48,'#eae9e1',N,false);
  box('t75-right-kymco-board',10.1,3.85,F+.75,.29,2.62,.95,'#d0cbc7',N);box('t75-right-kymco-red-edge',10.1,3.85,F+1.24,.31,2.62,.09,'#ad5557',N)
 }
 box('t75-sidewalk',0,-.08,F+1.15,W,.08,2.85,'#b0b1ab',s);
 return {s}
}
