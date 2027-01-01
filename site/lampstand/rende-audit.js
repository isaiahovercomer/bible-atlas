import * as T from '../vendor/three/three.module.min.js'
// No. 60 only. Neighboring 58/62 are visible but not attributed to the hall.
export function rende(context=false){
 const s=new T.Group(),mm=new Map(),tile='#c2a3a0',cream='#d3cec0',white='#e2dfd4',dark='#424b48',glass='#586867',iron='#777b70',red='#ac4141',metal='#c3c8bf',green='#7eab9c';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:c===metal?.25:0}));return mm.get(c)}
 let tex,topTex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#b29d91';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#c6a89d','#c8aba0','#c4a69b','#c9ad9f'][(i*5+j*3)%4];g.fillRect(j*16+1,i*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;const tc=document.createElement('canvas');tc.width=128;tc.height=128;const tg=tc.getContext('2d');tg.fillStyle='#aaa89f';tg.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){tg.fillStyle=['#ddd9cf','#d7d5cc','#d9d7ce','#e2dfd5'][(i*5+j*3)%4];tg.fillRect(j*16+1,i*16+1,15,15)}topTex=new T.CanvasTexture(tc);topTex.colorSpace=T.SRGBColorSpace;topTex.wrapS=topTex.wrapT=T.RepeatWrapping;topTex.anisotropy=4}
 function material(c,w,h){if((c!==tile&&c!=='#d6d2c5')||!tex)return mat(c);const t=(c===tile?tex:topTex).clone();t.repeat.set(Math.max(1,w/1.05),Math.max(1,h/1.05));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.9})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function tube(n,pts,r,color,p=s){const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),24,r,6,false),mat(color));o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(340,3400/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 // Three visible storeys; exact legal floor count, rear and interior are not established.
 box('rd-main-body',0,0,-1.4,5.8,9.45,12.0,tile);
 box('rd-third-floor-white',0,6.25,-1.4,5.84,3.2,12.05,'#d6d2c5');
 box('rd-flat-parapet',0,9.45,-1.4,5.87,.57,12.10,white);
 box('rd-white-tiled-band',0,2.80,4.60,5.8,.30,.28,white);
 box('rd-white-tiled-band',0,6.05,4.60,5.8,.36,.49,white);
 // Ground floor: actual four aluminum/glass panels, two with diamond mesh.
 box('rd-ground-opening',-.77,.07,4.64,3.45,2.55,.13,glass);
 for(let j=0;j<=4;j++)box('rd-glass-frame',-2.495+j*.8625,.09,4.77,.062,2.51,.09,metal);
 for(let y of [.09,.78,1.75,2.59])box('rd-door-horizontal',-.77,y,4.81,3.46,.062,.08,metal);
 for(let j=0;j<4;j++)box('rd-door-bottom-panel',-2.07+j*.8625,.13,4.83,.80,.58,.10,'#a6a69b');
 for(const x of [-.34,.52])for(let j=0;j<12;j++){
  const u0=Math.max(0,j*.13-.90),u1=Math.min(.82,j*.13);if(u1<=u0)continue;
  rod('rd-diamond-grille',[x-.41+u0,.83+(j*.13-u0),4.88],[x-.41+u1,.83+(j*.13-u1),4.88],.013,metal);
  rod('rd-diamond-grille',[x-.41+u0,.83+(u0+1.02-j*.13),4.89],[x-.41+u1,.83+(u1+1.02-j*.13),4.89],.013,metal)
 }
 box('rd-lower-signboard',-.8,3.02,4.91,3.47,.91,.13,'#dedbd6');
 lettering('rd-lower-sign','神愛世人',-.8,3.46,5.0,3.25,.82,red);
 // Second-floor bay with a three-sided projecting iron cage and arched patterned top.
 const B=new T.Group();B.name='rd-bow-window';s.add(B);
 box('rd-bow-window-base',-.79,4.02,4.98,3.34,.19,.75,white,B);
 box('rd-bow-window-glass',-.79,4.22,4.67,2.93,1.65,.13,glass,B);
 const pts=[[-2.43,4.63],[-1.96,5.20],[.39,5.20],[.89,4.63]];
 for(let j=0;j<3;j++){
  const [x,z]=pts[j],[X,Z]=pts[j+1];for(let q=0;q<=Math.ceil(Math.hypot(X-x,Z-z)/.13);q++){const k=q/Math.ceil(Math.hypot(X-x,Z-z)/.13);rod('rd-bay-vertical',[x+(X-x)*k,4.18,z+(Z-z)*k],[x+(X-x)*k,5.97,z+(Z-z)*k],.024,metal,B)}
  for(let y of [4.18,5.41,5.98])rod('rd-bay-horizontal',[x,y,z],[X,y,Z],.029,metal,B)
 }
 for(const x of [-1.38,-.20]){const a=Array.from({length:17},(_,i)=>[x+.57*Math.cos(i*Math.PI/16),5.41+.54*Math.sin(i*Math.PI/16),5.22]);tube('rd-bow-fan-arch',a,.026,metal,B);for(let j=0;j<5;j++)rod('rd-bow-fan-ray',[x,5.41,5.22],[x+.57*Math.cos(j*Math.PI/4),5.41+.54*Math.sin(j*Math.PI/4),5.22],.019,metal,B)}
 box('rd-second-floor-door',1.74,3.06,4.69,1.10,2.04,.13,'#d2cfc3');box('rd-second-floor-door-mesh',1.85,3.20,4.79,.69,1.78,.08,dark);
 for(let i=0;i<8;i++)rod('rd-upper-door-bars',[1.52+i*.09,3.23,4.86],[1.52+i*.09,4.95,4.86],.016,metal);
 // Tan outdoor staircase on right, with tiled solid cheeks and left silver rail.
 const n=15,run=4.62,rise=2.95,width=1.34,cx=1.72;
 for(let j=0;j<n;j++){const z=9.34-j*run/n;box('rd-stair-step',cx,0,z,width,(j+1)*rise/n,run/n+.025,'#c5b59b');box('rd-stair-nosing',cx,(j+1)*rise/n-.035,z+.13,width,.035,.05,'#ddd1bb')}
 for(const x of [cx-width/2-.1,cx+width/2+.1]){
  const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(run,0);sh.lineTo(run,rise+.80);sh.lineTo(0,.78);sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false}),mat(tile));o.name='rd-side-stair-wall';o.rotation.y=Math.PI/2;o.position.set(x-.09,0,9.48);s.add(o);
 }
 rod('rd-stair-handrail',[cx-width/2-.13,.94,9.4],[cx-width/2-.13,rise+.91,4.73],.033,metal);
 for(let j=0;j<=4;j++)rod('rd-handrail-post',[cx-width/2-.13,j*rise/4+.31,9.4-j*run/4],[cx-width/2-.13,j*rise/4+.91,9.4-j*run/4],.026,metal);
 box('rd-address-pier',2.40,0,9.40,.72,.90,.42,tile);box('rd-blue-address-plate',2.40,.72,9.64,.43,.20,.025,'#374b87');
 lettering('rd-door-address','60',2.40,.82,9.67,.40,.19,'#ffffff');
 // Upper facade and flat roof edge visible above porch; no rear detail fabricated.
 box('rd-third-floor-window',-.59,7.02,4.67,2.78,1.55,.16,glass);
 for(let j=0;j<=3;j++)box('rd-third-window-frame',-1.98+j*.9267,7.02,4.81,.067,1.55,.09,metal);
 box('rd-third-floor-panel',1.71,6.67,4.68,1.02,1.83,.14,glass);
 box('rd-visible-ac',1.01,7.04,4.99,.69,.56,.52,white);box('rd-ac-grille',1.01,7.16,5.26,.48,.34,.04,dark);
 box('rd-lower-ac',-2.57,2.77,5.02,.47,.69,.46,white);box('rd-lower-ac-grille',-2.57,2.93,5.28,.34,.42,.04,dark);
 // Cream translucent arch canopy unique to 60, unlike green neighbors.
 const C=new T.Group();C.name='rd-arched-canopy';s.add(C);
 const half=2.91,cy=5.87,cv=0.72,z0=4.86,z1=9.92;
 for(let q=0;q<18;q++){
  const a=Math.PI*q/18,b=Math.PI*(q+1)/18,x=half*Math.cos((a+b)/2),y=cy+cv*Math.sin((a+b)/2);
  const o=box('rd-canopy-panel',x,y,(z0+z1)/2,.56,.055,z1-z0,'#dcd6c5',C);o.rotation.z=Math.atan2(cv*(Math.sin(b)-Math.sin(a)),half*(Math.cos(b)-Math.cos(a)));
 }
 for(let j=0;j<=5;j++){const z=z0+(z1-z0)*j/5,pts=Array.from({length:21},(_,i)=>[half*Math.cos(Math.PI*i/20),cy+cv*Math.sin(Math.PI*i/20),z]);tube('rd-canopy-rib',pts,.035,'#50534d',C)}
 for(let j=0;j<=5;j++){const x=-half+j*2*half/5,y=cy+cv*Math.sqrt(1-(x/half)**2);rod('rd-longitudinal-canopy-bar',[x,y,z0],[x,y,z1],.027,'#50534d',C)}
 for(const x of [-2.86,2.86]){box('rd-canopy-post',x,0,9.84,.17,cy,.17,metal,C)}
 box('rd-upper-nameboard',-.84,5.99,10.04,4.17,.92,.16,'#e9e2db',C);
 box('rd-upper-red-panel',2.08,5.99,10.04,1.66,.92,.16,red,C);
 lettering('rd-canopy-name','台中市召會',-.84,6.45,10.14,3.95,.84,red,C);
 lettering('rd-canopy-hall','仁德會所',2.08,6.45,10.14,1.53,.55,'#fff4e5',C);
 box('rd-porch-tile',0,-.07,7.20,5.8,.11,5.5,'#c4b7a3');
 // Tiled forecourt grid, and no first-floor shutter as present at 62.
 for(let j=0;j<13;j++)box('rd-paving-joint',-2.9+j*5.8/12,.043,7.2,.014,.01,5.5,'#a79d8e');
 for(let j=0;j<13;j++)box('rd-paving-joint',0,.043,4.45+j*5.5/12,5.8,.01,.014,'#a79d8e');
 if(context){const A=new T.Group();A.name='rd-context';s.add(A);
 for(const x of [-5.83,5.83]){box('rd-neighbor',x,0,-1.4,5.8,9.8,12,tile,A);box('rd-neighbor-upper',x,6.25,-1.4,5.8,3.55,12,'#d6d2c5',A);box('rd-neighbor-shutter',x-.62,0,4.64,3.23,2.64,.1,dark,A);box('rd-neighbor-window',x-.60,4.1,4.70,3.0,1.62,.12,glass,A);box('rd-neighbor-green-canopy',x,5.8,7.35,5.8,.16,5.05,green,A);for(let q of [-2.71,2.71])box('rd-neighbor-canopy-post',x+q,0,9.70,.15,5.8,.15,metal,A)}
 box('rd-lane',0,-.13,13.4,24,.09,6.3,'#646a6a',A)}
 return{s,mats:[]}
}