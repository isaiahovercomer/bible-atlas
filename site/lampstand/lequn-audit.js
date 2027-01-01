import * as T from '../vendor/three/three.module.min.js'
// Guihe Building, 162 Lequn Street, hall on 7F. 2024-10 and 2025-10 street sources.
// Two street-facing wings and approximate satellite extent; no assertion of unseen rear layout.
export function lequn(context=false,mapAligned=false){
 const s=new T.Group(),materials=new Map(),tan='#c2ad91',trim='#b09b81',glass='#586b69',dark='#514f47',alum='#c2c3ba',white='#e4e0d5',metal='#7e827b';
 function mat(c){if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.84,metalness:c===metal?.22:0}));return materials.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#9a8e7c';g.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let j=0;j<8;j++){g.fillStyle=['#c5b296','#c7b69c','#bda88d','#c2ae92'][(r*5+j*3)%4];g.fillRect(j*16+1,r*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6}
 function mm(c,w,h){if(c!==tan||!tex)return mat(c);const q=tex.clone();q.repeat.set(Math.max(1,w/.65),Math.max(1,h/.65));q.needsUpdate=true;return new T.MeshStandardMaterial({map:q,roughness:.86})}
 function box(n,x,y,z,w,h,d,c,p=s,a=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),mm(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=a;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function prism(n,pts,y,h,c,p=s){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const o=new T.Mesh(g,mm(c,20,h));o.name=n;o.position.y=y;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function text(n,str,x,y,z,w,h,color,rot=0,p=s,vert=false,reverse=false){let m=new T.MeshBasicMaterial({color,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(310,3300/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.90/(vert?1:str.length),cv.height*.84/(vert?str.length:1)))+'px "DFKai-SB","Noto Serif CJK TC","Microsoft JhengHei",serif';const label=reverse?[...str].reverse().join(''):str;if(vert){for(let i=0;i<label.length;i++)g.fillText(label[i],cv.width/2,cv.height*(i+.5)/label.length)}else if(reverse){for(let i=0;i<label.length;i++)g.fillText(label[i],cv.width*(i+.5)/label.length,cv.height/2)}else g.fillText(label,cv.width/2,cv.height/2,cv.width*.96);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.userData.text=str;q.rotation.y=rot;q.position.set(x,y,z);p.add(q);return q}
 // A satellite-derived approximate two-wing plan with an eased corner; roof outline is not survey data.
 const shell=[[-18.75,13.6],[-17.2,14.5],[20,14.5],[20,4],[-7,4],[-7,-18],[-18.75,-18]];
 prism('lq-upper-shell',shell,3.4,19.0,tan);
 const recessed=[[-16.3,11.6],[20,11.6],[20,4],[-7,4],[-7,-18],[-16.3,-18]];
 prism('lq-rear-ground-core',recessed,0,3.4,tan);
 function plane(group,angle,x,y,z){const p=new T.Group();p.position.set(x,y,z);p.rotation.y=angle;group.add(p);return p}
 // Directional facade assemblies: different frontages, true projection of balcony slabs and horizontal railings.
 const L=new T.Group(),G=new T.Group();L.name='lq-lequn-wing';G.name='lq-guihe-wing';s.add(L,G);
 const Lx=[-15.6,-10.8,-6,-1.2,3.6,8.4,13.2,17.7],Gz=[-15.8,-11.0,-6.2,-1.4,3.4,8.2,12.4];
 const lp=plane(L,0,0,0,14.5),gp=plane(G,-Math.PI/2,-18.75,0,0);
 const st=3.2;for(let i=0;i<7;i++){const marker=new T.Group();marker.name='lq-floor';marker.userData.level=i+1;marker.position.y=i*st;s.add(marker)}
 function bay(root,x,y,w,i,isLequn){
  box('lq-window-back',x,y+.92,.05,w-.45,1.63,.12,glass,root);
  for(let j=0;j<3;j++)box('lq-aluminum-window-frame',x-w/2+.26+j*(w-.52)/2,y+.88,.15,.055,1.70,.080,alum,root);
  box('lq-balcony-slab',x,y+.10,.84,w+.06,.23,1.67,tan,root);
  box('lq-balcony-parapet',x,y+.34,1.59,w+.05,.76,.20,tan,root);
  box('lq-balcony-top-edge',x,y+1.12,1.63,w+.12,.08,.25,trim,root);
  // Inset parapet with metal rails where seen, not full blank walls.
  for(let j=0;j<2;j++)box('lq-horizontal-rail',x,y+1.21+j*.16,1.59,w-.32,.045,.055,metal,root);
  for(let j=0;j<6;j++)box('lq-rail-upright',x-w/2+.30+j*(w-.60)/5,y+1.16,1.60,.043,.29,.043,metal,root);
  box('lq-balcony-divider',x-w/2-.055,y+.10,.92,.20,2.88,1.9,tan,root);
  if((Math.round(x)+i)%3===0){box('lq-window-ac',x+w*.29,y+.95,.52,.73,.52,.72,alum,root);box('lq-ac-grille',x+w*.29,y+1.02,.92,.56,.36,.04,metal,root)}
  if(isLequn&&x>6&&((i+Math.round(x))%2===0)){
   for(let j=0;j<9;j++)box('lq-added-metal-cage-upright',x-w/2+.25+j*(w-.50)/8,y+1.11,1.79,.035,1.40,.045,metal,root);
   for(let j=0;j<4;j++)box('lq-added-metal-cage-bar',x,y+1.11+j*.42,1.79,w-.37,.045,.065,metal,root);
  }
 }
 for(let j=2;j<=6;j++){
  const y=3.4+(j-1)*st;
  for(let x of Lx)bay(lp,x,y,4.66,j,true);
  for(let z of Gz)bay(gp,z,y,4.66,j,false);
 }
 // 2F continuous screened windows, particularly around corner and Lequn side, are not just painted horizontal bars.
 const M=new T.Group();M.name='lq-second-floor-mesh';s.add(M);
 const ml=plane(M,0,0,0,14.55),mg=plane(M,-Math.PI/2,-18.8,0,0);
 function meshBay(p,x,w){box('lq-two-dark-glazing',x,4.0,.13,w-.18,1.86,.12,glass,p);box('lq-two-mesh-bottom',x,4.12,.74,w,.085,.09,alum,p);box('lq-two-mesh-top',x,5.95,.74,w,.085,.09,alum,p);
  for(let k=0;k<=4;k++)box('lq-two-mesh-frame',x-w/2+k*w/4,4.10,.74,.075,1.97,.08,alum,p);
  // Diagonal expanded screen, real geometric runs over representative bays; no duplicated photo texture.
  for(let j=-6;j<=Math.ceil(w/.30);j++){const a=j*.30,H=1.77,lo=Math.max(0,-a),hi=Math.min(H,w-a);if(hi<=lo)continue;rod('lq-screen-diagonal',[x-w/2+a+lo,4.15+lo,.76],[x-w/2+a+hi,4.15+hi,.76],.016,metal,p);rod('lq-screen-diagonal',[x+w/2-a-lo,4.15+lo,.78],[x+w/2-a-hi,4.15+hi,.78],.016,metal,p)}
 }
 for(let x of Lx)meshBay(ml,x,4.65);for(let z of Gz)meshBay(mg,z,4.65);
 // Ground-floor recessed arcade, not a full opaque mass. Shop doors are representative street-observed openings;
 // exact 162 access cannot be identified from the exterior photographs.
 const A=new T.Group();A.name='lq-recessed-arcade';s.add(A);
 const al=plane(A,0,0,0,14.5),ag=plane(A,-Math.PI/2,-18.75,0,0);
 function arcade(p,x,i){box('lq-store-opening',x,.13,-2.20,4.28,2.92,.13,i%3===1?dark:glass,p);
  if(i%3===1){for(let j=0;j<22;j++)box('lq-shutter-rib',x,.19+j*.124,-2.08,4.24,.035,.035,metal,p)}else{for(let j=0;j<4;j++)box('lq-storeframe',x-2.08+j*1.38,.1,-2.07,.075,2.97,.11,trim,p)}
  box('lq-arcade-column',x-2.36,0,1.04,.56,3.43,.61,tan,p);box('lq-floor-arcade',x,.02,-.85,4.80,.12,4.20,'#b7b4a9',p);
  if(i%3===0){for(let j=0;j<3;j++){box('lq-store-plant-pot',x-1.5+j*.75,.15,.55,.35,.35,.35,'#b16d49',p);let q=new T.Mesh(new T.IcosahedronGeometry(.42,1),mat('#4d7249'));q.position.set(x-1.5+j*.75,.72,.55);p.add(q)}}
 }
 for(let i=0;i<Lx.length;i++)arcade(al,Lx[i],i);
 for(let i=0;i<Gz.length;i++)arcade(ag,Gz[i],i+2);
  // Observed silver double door and its upper grille on the Lequn streetside near 156; exact house-number allocation pending.
 box('lq-silver-door',-1.2,.12,-1.98,3.72,2.55,.17,'#b5b6af',al);
 box('lq-silver-door-seam',-1.2,.14,-1.88,.055,2.52,.10,metal,al);
 for(let k of [-1,1])box('lq-silver-door-handle',-1.2+k*.22,1.11,-1.82,.08,.32,.07,metal,al);
 box('lq-silver-door-transom',-1.2,2.70,-1.87,3.7,.31,.09,dark,al);
 for(let j=0;j<14;j++)box('lq-door-grille',-2.98+j*.27,2.71,-1.82,.04,.29,.04,alum,al);
 box('lq-lequn-overhang',0,3.16,13.6,40,.24,3.95,tan,A);box('lq-guihe-overhang',-17.9,3.16,-1.0,3.8,.24,34.5,tan,A);
 box('lq-corner-column',-19.1,0,15.1,.64,3.43,.64,tan,A);
 // 7th-floor legal meeting location; no whole-building assignment. Actual protruding sign is high on Lequn side.
 const H=new T.Group();H.name='lq-seven-floor';H.userData.level=7;s.add(H);
 const S=new T.Group();S.name='lq-hall-sign';S.position.set(12.9,0,15.7);H.add(S);
 box('lq-sign-whiteboard',0,16.9,.85,.38,4.9,1.14,'#eee5d6',S);
 box('lq-sign-red-foot',0,16.9,.85,.40,.69,1.16,'#ab4240',S);
 for(let k of [-1,1])text(k===1?'lq-hall-name':'lq-hall-name-return','台中市召會',k*.21,19.68,.85,.96,3.72,'#aa433e',k*Math.PI/2,S,true);
 for(let y of [17.02,21.54])box('lq-sign-bracket',0,y,.25,.23,.14,1.11,metal,S);
 // Actual adjacent blue-white clinic sign below the meeting-hall sign, distinct from the hall.
 const clinic=new T.Group();clinic.name='lq-clinic-landmark';clinic.position.set(12.8,0,15.5);s.add(clinic);
 box('lq-clinic-sign-board',0,3.7,.80,.32,5.0,1.16,'#f0f0e9',clinic);
 for(let k of [-1,1])text('lq-clinic-label','慶安中醫診所',k*.18,6.23,.80,.94,4.50,'#245394',k*Math.PI/2,clinic,true);
 // Corner parapet's historical right-to-left building name from frontal image; actual roof shell is partly metal.
 const cap=plane(s,-Math.PI/2,-19.35,0,9.55);
 box('lq-roof-name-band',0,22.2,.31,9.6,1.21,.32,tan,cap);
 text('lq-building-name','貴和大廈',0,22.79,.50,8.15,1.00,'#e4d8b9',0,cap,false,true);
 box('lq-roof-front-parapet',0,22.2,15.35,40,.80,.52,tan);
 box('lq-roof-side-parapet',-19.2,22.2,-1.0,.52,.80,34.4,tan);
 // Visible light-metal rooftop additions: approximate segments, not asserted ownership / exact interior.
 const R=new T.Group();R.name='lq-visible-metal-roof';s.add(R);
 box('lq-roof-metal-lequn',1,23.0,10,36.7,1.86,7.6,'#b7b9af',R);
 box('lq-roof-metal-guihe',-14.8,23.0,-2,7.1,1.82,29.5,'#b9b9b0',R);
 for(let x=-16.5;x<18;x+=3.1)box('lq-roof-metal-window',x,23.60,13.85,1.72,.76,.08,glass,R);
 for(let z=-15.8;z<12.6;z+=3.1)box('lq-roof-metal-window-side',-18.41,23.60,z,1.50,.72,.09,glass,R,-Math.PI/2);
 // A flower-shop fascia is an observed landmark near the corner. No brand logo or copied ad artwork.
 box('lq-flower-shop-band',-19.68,3.55,10.0,.28,1.07,7.9,'#a4aa83');
 text('lq-flower-shop-title','向日葵花坊',-19.84,4.06,10.0,6.6,.73,'#e5e3c9',-Math.PI/2);
 if(context){const C=new T.Group();C.name='lq-context';s.add(C);box('lq-context-ground',0,-.25,0,66,.16,66,'#b9b7ad',C);box('lq-lequn-road',0,-.07,22.5,66,.06,9.5,'#717578',C).receiveShadow=false;box('lq-guihe-road',-25.4,-.05,0,8.0,.05,64,'#717578',C).receiveShadow=false;for(let i=0;i<6;i++){box('lq-crosswalk-lequn',-30+i*1.3,.008,21.7,.65,.025,4.7,'#d6d4c1',C);box('lq-crosswalk-guihe',-24.8,.012,17.6+i*1.15,5.6,.02,.58,'#d6d4c1',C)}for(let i=0;i<2;i++){let x=-22.4,z=18.8+i*10;rod('lq-traffic-pole',[x,0,z],[x,5.5,z],.09,metal,C);box('lq-traffic-head',x,5.10,z,.32,.9,.32,'#424943',C)}box('lq-neighbor-context',24,0,7.5,6.0,12.0,12.0,'#b9b6a6',C)}
 if(mapAligned){const g=new T.Group();s.rotation.y=135*Math.PI/180;s.position.set(-27.5,0,1.3);g.add(s);return {s:g,mats:[]}}
 return {s,mats:[]}
}