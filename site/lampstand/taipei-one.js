import * as T from '../vendor/three/three.module.min.js'
// Hall 1, Jinshan S Rd 72. 2025-04 street panorama and 2019/2023 photographs.
// Estimated geometry; no claim of exact survey dimensions, hidden wings or interior.
export function taipeiOne(context=false){
 const s=new T.Group(),mm=new Map(),tile='#c5b7a2',frame='#dad4c8',grey='#8f887e',g1='#4a7d79',g2='#7cadab',g3='#526c68',green='#087763',stone='#b3ab9e',bronze='#7e7771';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.83,metalness:c===bronze?.22:0}));return mm.get(c)}
 let txt;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#a9a094';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#c5b7a2','#c0b3a1','#cbbdaa','#c7b9a7'][(i*3+j*7)%4];g.fillRect(j*16+1,i*16+1,15,15)}txt=new T.CanvasTexture(cv);txt.colorSpace=T.SRGBColorSpace;txt.wrapS=txt.wrapT=T.RepeatWrapping;txt.anisotropy=4}
 function box(n,x,y,z,w,h,d,c,p=s){let m=mat(c);if(c===tile&&txt){const tex=txt.clone();tex.repeat.set(Math.max(1,w/.42),Math.max(1,h/.42));tex.needsUpdate=true;m=new T.MeshStandardMaterial({map:tex,roughness:.9})}const a=new T.Mesh(new T.BoxGeometry(w,h,d),m);a.position.set(x,y+h/2,z);a.name=n;a.castShadow=a.receiveShadow=true;p.add(a);return a}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);let o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,rot=0,p=s,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(300,3500/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.font='bold '+Math.floor(Math.min(cv.height*.85,cv.width*.94/word.length*(vertical?word.length:1),vertical?cv.height*.88/word.length:Infinity))+'px "DFKai-SB","Noto Serif CJK TC","Microsoft JhengHei",serif';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else if(word==='第一聚會所'){g.font='bold '+Math.floor(Math.min(cv.height*.42,cv.width*.28))+'px serif';g.fillText('第 一',cv.width/2,cv.height*.27);g.fillText('聚會所',cv.width/2,cv.height*.73)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.96);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.userData.text=word;q.position.set(x,y,z);q.rotation.y=rot;p.add(q);return q}
 // Upper mass, pale small-tile cladding and front parapet. Back and roof are intentionally plain estimates.
 box('t1-main-upper',0,3.6,-.15,39.6,14.35,20.7,tile);
 box('t1-rear-ground',0,0,-3.1,39.6,3.6,14.0,tile);
 box('t1-parapet',0,17.75,10.4,39.6,1.3,.52,tile);
 // A narrow lower, slightly set-back left strip with paired small square windows visible in 2019.
 box('t1-left-step',-21.65,0,-.45,3.7,17.65,20.1,tile);
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)box('t1-left-small-window',-22.45+j*1.63,4.65+i*3.1,9.72,.68,1.0,.1,g3);
 // Four upper window rows: broad second-storey groups, higher narrow bays, white vertical ribs.
 const ys=[4.65,8.25,11.75,15.15];
 for(let row=0;row<4;row++){
  const R=new T.Group();R.name='t1-window-row';s.add(R);
  const cols=row===0?[-17.25,-12.85,-8.45,-4.05,.35,4.75,9.15,13.55,17.65]:[-17.6,-14.4,-11.2,-8,-4.8,-1.6,1.6,4.8,8,11.2,14.4,17.6];
  for(let j=0;j<cols.length;j++){
   const x=cols[j],ww=row===0?3.5:2.48,hh=row===0?1.25:1.44;
   box('t1-window-frame',x,ys[row]-.08,10.32,ww+.16,hh+.16,.17,frame,R);
   const panes=row===0?3:(j%5===0?1:2);
   for(let k=0;k<panes;k++){const cx=x-ww/2+(k+.5)*ww/panes;box('t1-window-glazing',cx,ys[row],10.44,ww/panes-.07,hh,.08,[g1,g2,g3][(j+row+k)%3],R);if(k>0)box('t1-window-mullion',cx-ww/panes/2,ys[row],10.51,.045,hh,.06,frame,R)}
   if(row>0){box('t1-white-rib',x-ww/2-.16,ys[row]-.18,10.38,.13,3.12,.29,frame,R);if(j%3===1)box('t1-white-rib',x+ww/2+.13,ys[row]-1.48,10.40,.12,1.35,.25,frame,R)}
  }
 }
 for(const [x,y] of [[13.4,16.1],[16.7,13.2],[-14,12.0]]){box('t1-ac',x,y,10.85,.82,.62,.55,'#b3b6b1');box('t1-ac-grille',x,y+.10,11.15,.60,.40,.035,grey)}
 // Recessed first-floor arcade with square beige columns and actual dark belt in stone passages.
 const P=new T.Group();P.name='t1-porch';s.add(P);
 const xs=[-19.7,-14,-8.4,-2.8,2.8,8.4,14,19.7];
 for(const x of xs){box('t1-arcade-column',x,0,10.1,.84,3.59,.95,tile,P);box('t1-arcade-pier-inner',x,0,8.15,.58,3.35,.45,stone,P)}
 box('t1-porch-floor',0,.05,9.25,39.6,.23,4.8,stone,P);
 box('t1-porch-ceiling',0,3.35,9.2,39.6,.25,4.1,'#c8c8bd',P);
 box('t1-porch-back',0,0,6.8,39.6,3.35,.35,stone,P);
 for(let j=0;j<7;j++){
  const x=(xs[j]+xs[j+1])/2;
  if(j===3)continue;
  if(j===1){ // 2019 documented silver roller grille at the hall door; not a painted flat panel.
   box('t1-hall-glass',x,.31,7.13,4.25,2.75,.13,g3,P);for(let i=0;i<19;i++)box('t1-hall-grille',x,.36+i*.142,7.29,4.25,.027,.09,'#a7a9a6',P);for(let i=0;i<7;i++)box('t1-hall-grille-upright',x-2.1+i*.7,.33,7.29,.034,2.75,.10,bronze,P);
  }else{
   box('t1-display-glass',x,.47,7.13,4.45,2.63,.13,j%2?g3:'#3d514e',P);
   for(let i=0;i<4;i++)box('t1-display-mullion',x-2.2+i*1.46,.45,7.23,.07,2.68,.09,frame,P);
   box('t1-browse-rail',x,.55,9.4,4.70,.055,.09,'#3f4a43',P);for(let i=0;i<12;i++)box('t1-rail-upright',x-2.3+i*.42,.27,9.4,.05,.88,.05,'#3f4a43',P);
   for(let i=0;i<4;i++){box('t1-plant-pot',x-1.75+i*1.15,.27,9.02,.49,.43,.48,'#d6c4aa',P);const shrub=new T.Mesh(new T.IcosahedronGeometry(.43,2),mat('#4c714a'));shrub.position.set(x-1.75+i*1.15,.96,9.02);shrub.scale.set(1,1.1,.8);P.add(shrub)}
  }
 }
 // Round green-white arcade markers are shown as abstract medallions, not a copied logo.
 for(const x of xs.slice(1,-1)){
  let disk=new T.Mesh(new T.CylinderGeometry(.46,.46,.13,32),mat(green));disk.name='t1-round-green-marker';disk.rotation.x=Math.PI/2;disk.position.set(x,3.12,11.38);P.add(disk);
  let rim=new T.Mesh(new T.TorusGeometry(.39,.025,8,32),mat('#d8e1d3'));rim.position.set(x,3.12,11.47);P.add(rim);
 }
 // Jinshan bookstore (2023 front detail), center of front. Glass door and visible entrance surfaces.
 const B=new T.Group();B.name='t1-bookshop-canopy';s.add(B);
 box('t1-bookshop-wall',0,0,7.15,5.55,3.35,.18,stone,B);
 box('t1-bookshop-black-belt',0,.88,7.27,5.5,.12,.10,'#353c37',B);
 box('t1-bookshop-glass',0,.29,7.39,3.28,2.58,.12,'#9abcb6',B);
 for(let i=0;i<5;i++)box('t1-bookshop-door-frame',-1.64+i*.82,.27,7.50,.075,2.65,.10,'#b8b9b2',B);
 box('t1-bookshop-transom',0,2.92,7.51,3.4,.17,.12,'#8c8f89',B);
 box('t1-bookshop-green-sign',0,2.93,8.78,4.75,.55,.38,green,B);
 lettering('t1-bookshop-letter','臺灣福音書房',0,3.20,8.99,4.08,.46,'#e6f1e8',0,B);
 box('t1-number-plate',-2.15,1.68,7.35,.47,.34,.05,'#b74752',B);
 lettering('t1-number-72','72',-2.15,1.85,7.39,.43,.29,'#fff5e8',0,B);
 for(let x of [-1.98,1.98]){box('t1-bookshop-plant',x,.28,7.87,.42,.40,.42,'#b26e51',B);let q=new T.Mesh(new T.IcosahedronGeometry(.43,2),mat('#44694c'));q.position.set(x,1.0,7.87);q.scale.y=1.43;B.add(q)}
 // Shallow green translucent triangular glass roof with black steel ribs.
 function canopy(x,z,w,p){const v=[-w/2,0,0,0,.52,0,w/2,0,0,-w/2,0,2.0,0,.52,2.0,w/2,0,2.0];const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex([0,3,4,0,4,1,1,4,5,1,5,2]);geo.computeVertexNormals();const roof=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#648e76',transparent:true,opacity:.72,side:T.DoubleSide,roughness:.58}));roof.name='t1-green-glass-roof';roof.position.set(x,3.25,z);p.add(roof);for(const a of [-w/2,0,w/2])rod('t1-canopy-rib',[x+a,3.25+(a===0?.52:0),z],[x+a,3.25+(a===0?.52:0),z+2],.065,'#3f514a',p);for(const zz of [z,z+2]){rod('t1-canopy-end',[x-w/2,3.25,zz],[x,3.77,zz],.055,'#3f514a',p);rod('t1-canopy-end',[x,3.77,zz],[x+w/2,3.25,zz],.055,'#3f514a',p)}}
 canopy(0,10.70,5.55,B);
 for(let j=0;j<2;j++)box('t1-entry-step',0,.03+j*.12,12.00-j*.33,5.35,.12,.90,stone,P);
 // The actual white sign projects at the right edge of the main beige facade. The red lower block is distinct.
 const S=new T.Group();S.name='t1-projecting-sign';S.position.set(19.65,0,10.75);s.add(S);
 box('t1-sign-white',0,7.6,1.0,.46,7.7,1.38,'#efede4',S);
 box('t1-sign-red-lower',0,7.6,1.0,.48,1.36,1.40,'#ae3837',S);
 for(const sign of [-1,1]){
  lettering(sign===1?'t1-hall-sign-text':'t1-hall-sign-return','台北市召會',sign*.252,12.05,1.0,1.12,6.05,'#b33d3b',sign*Math.PI/2,S,true);
  lettering(sign===1?'t1-hall-number':'t1-hall-number-return','第一聚會所',sign*.262,8.30,1.0,1.28,.81,'#fff5ee',sign*Math.PI/2,S);
 }
 for(let y of [7.6,15.15])box('t1-sign-mount',0,y,.10,.32,.22,1.25,bronze,S);
 if(context){
  const C=new T.Group();C.name='t1-adjacent-context';s.add(C);
  // Grey adjoining mass and rear shapes seen in street photographs, not verified as part of the hall.
  box('t1-grey-neighbor',29.5,0,-.15,19,18.1,20.7,'#b4b6b1',C);
  box('t1-grey-vertical-screen',20.5,3.65,10.4,1.4,13.5,.25,'#494a43',C);
  for(let j=0;j<7;j++)box('t1-grey-screen-rib',19.86+j*.21,3.65,10.59,.05,13.5,.11,grey,C);
  for(let y of [4.8,15.3])box('t1-grey-horizontal-screen',29.9,y,10.4,17.5,1.55,.20,'#49534e',C);
  for(let y of [8.15,11.4])for(let j=0;j<10;j++)box('t1-grey-window',21.9+j*1.7,y,10.44,.77,1.5,.13,g1,C);
  canopy(29.5,9.80,8.0,C);
  box('t1-left-neighbor',-29.5,0,-1.7,11,21,17.5,'#b8c7c4',C);
  box('t1-pavement',0,-.19,13.5,83,.15,7.4,'#a9a59c',C);box('t1-street',0,-.15,25,95,.1,18.5,'#686d6f',C);box('t1-median',0,0,33.8,92,.35,.8,'#ada99a',C);
  for(let x of [-15.6,13.0]){rod('t1-tree-trunk',[x,0,13.7],[x,.8+4.9,13.65],.23,'#5e5445',C);for(let j=0;j<11;j++){const t=new T.Mesh(new T.IcosahedronGeometry(1.05+(j%3)*.24,1),mat(['#4d744f','#66834d','#557544'][j%3]));t.position.set(x+Math.cos(j*2.4)*1.6,5.6+j%3*.7,13.7+Math.sin(j*2.4)*1.5);C.add(t)}}
 }
 return {s,mats:[]}
}