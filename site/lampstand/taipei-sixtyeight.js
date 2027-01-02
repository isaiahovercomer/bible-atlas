import * as T from '../vendor/three/three.module.min.js';
// 2018-02 streetscape + two 2026-05 public exterior photos; no private interior geometry.
export function taipeiSixtyeight(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),gray='#696a66',brown='#76675b',white='#f2ead8',metal='#a6aaa5',green='#8d9e91',red='#b33030',dark='#393b38';
 s.userData={hallFloor:1,sharedHost:true,unitBoundaryVerified:false,roofScriptureVerified:false,footprintSurveyed:false,streetDate:'2018-02',latestPhoto:'2026-05'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.9}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s,rx=0,rz=0){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);q.rotation.set(rx,0,rz);p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*220);cv.height=Math.max(128,h*240);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.94/(vertical?1:t.length),cv.height*.86/(vertical?t.length:1)))+'px "BTM Kai","Microsoft JhengHei",serif';if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.98);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const Q=group('t68-public-courtyard');Q.userData.isHall=false;
 box('t68-courtyard-concrete',0,-.13,2,5.64,.13,15.0,'#858177',Q);
 const P=group('t68-signed-rear-facade');P.userData.isHall=true;
 box('t68-low-signed-mass',0,0,-5.6,5.6,3.30,4.6,gray,P);
 box('t68-gray-front-panels',0,.05,-3.23,5.55,2.60,.13,'#828581',P);
 for(let x of [-1.85,0,1.85])box('t68-gray-panel-joint',x,.11,-3.15,.025,2.51,.035,dark,P);
 const roof=group('t68-green-gable',P); const rw=5.75, rise=.68, span=rw/2, theta=Math.atan(rise/span);
 box('t68-green-roof-left',-span/2,3.30+rise/2,-5.56,Math.hypot(span,rise),.13,4.8,green,roof,0,theta);box('t68-green-roof-right',span/2,3.30+rise/2,-5.56,Math.hypot(span,rise),.13,4.8,green,roof,0,-theta);
 const face=new T.Shape();face.moveTo(-span,0);face.lineTo(span,0);face.lineTo(0,rise);face.closePath();const front=new T.Mesh(new T.ShapeGeometry(face),mat(green));front.name='t68-triangular-fascia';front.position.set(0,3.36,-3.11);roof.add(front);
 const sign=group('t68-two-line-name-lightbox',P);box('t68-white-lightbox',0,2.02,-3.02,4.83,1.45,.22,'#f4f3e5',sign);words('t68-sign-top','台北市召會',0,3.08,-2.89,4.49,.59,red,sign);words('t68-sign-bottom','第六十八會所',0,2.42,-2.89,4.49,.59,red,sign);
 const R=group('t68-right-public-frontage');R.userData.isHall=null;
 box('t68-right-gray-textured-ground',3.42,0,-.3,1.22,3.30,5.9,gray,R);
 const glass=box('t68-right-glass-entry',2.78,.12,1.14,.09,2.46,1.42,'#7c9994',R);for(let j=0;j<5;j++)box('t68-glass-door-mullion',2.72,.10,.48+j*.33,.09,2.56,.04,brown,R);for(let j=0;j<5;j++)box('t68-glass-grid',2.72,.1+j*.50,1.14,.08,.035,1.42,metal,R);
 for(let z of [-1.15,3.0]){box('t68-right-dark-grille-window',2.77,.94,z,.075,1.35,1.22,'#474b47',R);for(let i=0;i<7;i++)box('t68-right-window-grille',2.70,.9,z-.58+i*.18,.025,1.48,.04,dark,R)}
 box('t68-long-right-canopy',2.73,2.77,-.25,2.0,.12,6.35,'#596160',R);for(let j=0;j<7;j++)box('t68-canopy-support',2.70,2.68,-3.07+j*.95,2,.09,.065,dark,R);
 const L=group('t68-left-residential-context');L.userData.isHall=false;const H=group('t68-right-residential-context');H.userData.isHall=false;
 if(context){for(const [p,x,col] of [[L,-5.9,'#aa9b89'],[H,5.9,'#a0a39b']]){const sx=x<0?1:-1;box('t68-context-host',x,0,-.15,6.1,10.8,11.7,col,p);for(let j=0;j<3;j++){const y=3.3+j*2.5;box('t68-context-balcony-slab',x+sx*3.15,y,-.1,.70,.18,10.7,'#8e8b7c',p);box('t68-context-dark-window-belt',x+sx*3.02,y+.45,-.1,.1,1.55,9.6,'#524e49',p);for(let k=0;k<22;k++)box('t68-context-caged-balcony',x+sx*3.48,y+.2,-5.22+k*.47,.045,1.77,.046,metal,p);box('t68-context-sill',x+sx*3.48,y+1.97,-.1,.06,.06,10.5,metal,p);if(x<0)for(let k=0;k<20;k++){const z=-5.12+k*.50;const a=new T.Vector3(x+sx*3.50,y+.23,z),b=new T.Vector3(x+sx*3.50,y+1.92,z+.48),d=b.clone().sub(a);const rod=new T.Mesh(new T.CylinderGeometry(.014,.014,d.length(),6),mat('#97968a'));rod.position.copy(a.add(b).multiplyScalar(.5));rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(rod)}}
 for(let j=0;j<17;j++)box('t68-context-tile-joint',x+sx*3.04,3.3+j*.44,-.1,.022,.018,11.4,'#8c887c',p);
 for(let z of [-2.3,1.1,3.4]){box('t68-context-ground-window',x+sx*3.10,.45,z,.13,2.02,1.7,'#5b5952',p);for(let k=0;k<9;k++)box('t68-context-ground-bars',x+sx*3.19,.42,z-.8+k*.20,.05,2.08,.035,dark,p)}
 }
 box('t68-left-sheet-canopy',-2.83,2.57,.1,1.38,.11,10.5,'#6d6256',L);box('t68-left-warm-glass-entry',-2.77,.12,1.1,.08,2.4,1.3,'#ad9975',L);
 // Approximate example of a water tank visible beyond the low gable, not part of the venue.
 const tank=new T.Mesh(new T.CylinderGeometry(.42,.42,1.55,20),mat('#b1b7b5'));tank.name='t68-adjacent-water-tank';tank.position.set(-2.3,5.25,-5.3);L.add(tank);
 }
 const gate=group('t68-silver-gate',Q);gate.userData.isHall=false;
 for(const x of [-2.64,2.64])box('t68-gate-post',x,0,8.6,.12,1.61,.12,metal,gate);
 for(let j=0;j<12;j++)box('t68-left-gate-vertical',-2.63+j*.19,0,8.6,.045,1.53,.06,metal,gate);
 for(let j=0;j<11;j++)box('t68-right-gate-vertical',2.63-j*.16,0,8.6,.045,1.53,.06,metal,gate);
 for(let y of [.09,1.38]){box('t68-left-gate-horizontal',-1.58,y,8.6,2.16,.07,.07,metal,gate);box('t68-right-gate-horizontal',1.82,y,8.6,1.76,.07,.07,metal,gate)}
 box('t68-gate-white-red-notice',-1.3,.24,8.66,.75,1.10,.055,white,gate);words('t68-gate-notice','台北市召會',-1.10,.79,8.70,.29,1.04,red,gate,true);words('t68-gate-private-land','私有土地',-1.47,.79,8.7,.29,1.04,red,gate,true);
 const plants=group('t68-courtyard-planters',Q);plants.userData.isHall=false;
 for(let j=0;j<5;j++){const z=-1.25+j*1.83,x=1.98+(j%2)*.13;box('t68-rectangular-pot',x,.01,z,.79,.36,.93,'#a4a5a0',plants);box('t68-pot-top',x,.36,z,.80,.10,.94,'#c8c8be',plants);box('t68-pot-soil',x,.46,z,.63,.03,.76,'#4e493a',plants);const tr=new T.Mesh(new T.CylinderGeometry(.028,.05,.78,8),mat('#71624a'));tr.position.set(x,.81,z);plants.add(tr);for(let i=0;i<5;i++){const leaf=new T.Mesh(new T.IcosahedronGeometry(.26,1),mat(['#51734c','#688655','#3c6649'][i%3]));leaf.position.set(x+Math.sin(i*2.4+j)*.22,1.0+.08*i+(.05*j),z+Math.cos(i*2.4+j)*.23);leaf.scale.set(1,.65,.85);plants.add(leaf)}}
 if(context){const tree=group('t68-right-courtyard-tree',Q);tree.userData.isHall=false;const stem=new T.Mesh(new T.CylinderGeometry(.09,.16,3.45,12),mat('#6b5c45'));stem.position.set(2.63,1.72,7.2);tree.add(stem);for(let i=0;i<9;i++){const c=new T.Mesh(new T.IcosahedronGeometry(.72,2),mat(['#55734b','#6b8855','#456a48'][i%3]));c.position.set(2.95+Math.sin(i*2.4)*.57,3.25+(i%3)*.37,7.2+Math.cos(i*2.4)*.66);c.scale.set(1,.57,1);tree.add(c)}}
 return {s}
}
