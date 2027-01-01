import * as T from '../vendor/three/three.module.min.js'
// Xuefu Rd 2, 2F; 12F Liangxing building. Street photos 2025-10 & 2024-10.
// Local facade axes are aligned to the original OSM outline for the shared map model.
export function zhongxing(context=false,mapAligned=false){
 const s=new T.Group(),mats=new Map(),white='#d9d6cd',pink='#c3958e',gray='#a4a5a1',dark='#555a59',glass='#394f54',iron='#666e6c';
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.86,metalness:c===iron?.24:0}));return mats.get(c)}
 let texture;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#989b99';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#ece8e1','#e3e0d9','#e9e5de','#e0ddd4'][(j+i*3)%4];g.fillRect(j*16+1,i*16+1,15,15)}texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.anisotropy=5}
 function masonry(c,w,h){if(!texture||![white,pink].includes(c))return mat(c);const t=texture.clone();t.repeat.set(Math.max(1,w/.65),Math.max(1,h/.65));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,color:c===pink?'#d3a19a':'#ffffff',roughness:.93})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),masonry(c,w,h));o.position.set(x,y+h/2,z);o.rotation.y=rot;o.name=n;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),10),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function text(n,str,x,y,z,w,h,color,rot=0,p=s,vertical=false){let m=new T.MeshBasicMaterial({color,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(300,3500/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const c=cv.getContext('2d');c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;c.font='bold '+Math.floor(Math.min(cv.width*.9/(vertical?1:str.length),cv.height*.88/(vertical?str.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vertical){for(let i=0;i<str.length;i++)c.fillText(str[i],cv.width/2,cv.height*(i+.5)/str.length)}else c.fillText(str,cv.width/2,cv.height/2,cv.width*.96);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.userData.text=str;q.rotation.y=rot;q.position.set(x,y,z);p.add(q);return q}
 function prism(n,points,y,h,c,p=s){const sh=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));const geo=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});geo.rotateX(-Math.PI/2);const o=new T.Mesh(geo,masonry(c,12,h));o.name=n;o.position.y=y;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 // The GIS footprint is an irregular stepped building; preserve its measured context, not a generic tower.
 // Front is locally +Z: approx 203 degrees (south-west) for world-aligned geometry.
 const outline=[[-3.2,5.35],[-3.52,2.63],[-5.94,2.77],[-6.39,-.37],[-10.04,-.15],[-10.14,-5.5],[4.16,-7.09],[6.53,-4.31],[8.56,.68],[9.24,5.35]];
 prism('zx-upper-core',outline,3.6,39.55,white);
 // True lower recessed arcade. No opaque first-floor extrusion over the observed bays.
 prism('zx-ground-core',[[-3.1,2.45],[-5.8,2.5],[-6.3,-.45],[-10,-.35],[-10,-5.4],[4.15,-7.0],[6.3,-4.2],[6.9,.6],[6.9,2.45]],0,3.6,white);
 const step=3.55;
 for(let i=0;i<12;i++){const F=new T.Group();F.name='zx-floor';F.userData.level=i+1;F.position.y=i*step;s.add(F);if(i===0)continue;
  // Front staggered window bays and two facade planes; upper levels have deeply recessed triangular balconies.
  if(i<7){
   box('zx-pink-facade',4.2,0,5.38,7.7,step-.04,.16,pink,F);
   for(const x of [-1.8,1.5,5.7]){box('zx-front-window',x,.82,5.49,x===5.7?2.6:2.9,1.35,.13,glass,F);box('zx-frame-mullion',x,.83,5.59,.08,1.33,.09,gray,F)}
   for(const x of [-1.4,2.0]){box('zx-balcony-slab',x,.12,6.31,3.3,.31,1.75,white,F);box('zx-balcony-front',x,.39,7.06,3.30,.78,.17,white,F);box('zx-balcony-dark-opening',x,1.20,5.54,2.75,1.65,.11,dark,F)}
  }else{
   for(const x of [-1.1,4.45]){
    box('zx-upper-glazing',x,.65,5.48,4.08,2.24,.12,glass,F);
    // Triangular/slanted concrete balcony slabs, not fictitious roofs or painted recesses.
    prism('zx-triangular-balcony',[[x-2.1,5.52],[x+2.1,5.52],[x+1.5,7.30],[x-1.85,6.72]],.10,.32,white,F);
    prism('zx-triangular-balcony',[[x-2.1,5.52],[x+2.1,5.52],[x+1.5,7.30],[x-1.85,6.72]],2.98,.29,white,F);
    const fin=new T.Shape([new T.Vector2(x-2.10,.40),new T.Vector2(x-2.10,2.85),new T.Vector2(x-.80,.40)]);const fgeo=new T.ExtrudeGeometry(fin,{depth:.18,bevelEnabled:false});const blade=new T.Mesh(fgeo,mat(white));blade.name='zx-balcony-diagonal-fin';blade.position.z=6.57;blade.castShadow=true;F.add(blade);
    rod('zx-angular-rail',[x-1.85,.89,6.72],[x+1.5,.89,7.30],.045,iron,F);for(let j=0;j<6;j++)rod('zx-rail-post',[x-1.85+j*.67,.42,6.72+j*.116],[x-1.85+j*.67,.89,6.72+j*.116],.031,iron,F);
   }
  }
  // The actual eastern street wall is stepped with white tile, dark openings and metal cages.
  for(const [z,x,w] of [[4.25,9.18,2.35],[.3,8.56,2.30],[-3.35,7.10,1.72]]){
   box('zx-side-window',x+.08,1.02,z,w,1.40,.14,glass,F,Math.PI/2);
   box('zx-side-horizontal-sill',x+.15,.85,z,w+.22,.16,.43,gray,F,Math.PI/2);
   if((i+Math.round(z))%3===0){box('zx-metal-window-cage',x+.33,1.0,z,w,1.45,.46,iron,F,Math.PI/2);for(let j=0;j<7;j++)box('zx-side-cage-bar',x+.62,1.0,z-w/2+j*w/6,.035,1.45,.04,gray,F);box('zx-cage-glazing',x+.65,1.12,z,w-.20,1.18,.025,glass,F,Math.PI/2)}
  }
  // Narrow west stair/balcony frontage seen from school road.
  for(const z of [3.4,-.3,-3.7]){const x=z>0?-3.50:z>-.5?-6.35:-10.0;box('zx-west-window',x-.07,.91,z,1.84,1.38,.13,glass,F,-Math.PI/2);if((i+Math.round(z))%2===0){box('zx-west-sill',x-.3,.55,z,2.26,.24,.72,white,F,-Math.PI/2);box('zx-west-balcony',x-.71,.78,z,2.26,.72,.10,white,F,-Math.PI/2)}}
  if(i%2===0){box('zx-ac-unit',7.1,1.1,5.91,.72,.46,.66,'#b5b5ac',F);box('zx-ac-grille',7.1,1.18,6.28,.53,.32,.03,gray,F)}
 }
 // Structurally distinct white piers and stepped roofline; exact roof layout not known.
 for(const x of [-3.0,1.8,8.9])box('zx-vertical-masonry-pier',x,3.6,6.59,.72,39.58,1.29,white);
 for(const x of [-3.0,1.8])box('zx-upper-deep-pier',x,25.0,7.12,.52,18.0,.54,gray);
 box('zx-east-tall-wall',8.83,3.6,4.2,.66,40.0,5.9,white);
 box('zx-roof-step',3.2,42.65,-1.6,11.65,1.5,7.8,white);
 for(let x of [-2,1.8,6.2]){rod('zx-roof-rail',[x,43.15,5.28],[x,44.1,5.28],.045,iron);rod('zx-roof-top-rail',[x,44.1,5.28],[x+2.1,44.1,5.28],.04,iron)}
 // Actual facade building name (visible on photo); the billboard image is not reproduced.
 box('zx-building-letter-band',4.5,21.67,5.69,7.7,.87,.29,white);
 text('zx-building-name','良星大廈',4.5,22.11,5.86,6.7,.75,'#424d4b');
 box('zx-billboard-backing',5.75,8.0,5.88,5.30,8.5,.22,'#a78c87');
 box('zx-billboard-upper',5.75,12.3,6.01,5.25,4.15,.06,'#d2d8cc');
 // No invented billboard text or artwork.
 // True corner store arcade, colored belt running continuously around the public corner.
 const A=new T.Group();A.name='zx-shop-wrap';s.add(A);
 box('zx-shop-glazing',2.1,.15,3.10,9.2,3.05,.17,glass,A);
 for(let x=-2.1;x<6.6;x+=1.4)box('zx-shop-door-frames',x,.15,3.24,.08,3.10,.12,iron,A);
 box('zx-shop-side-glazing',-3.11,.15,1.0,4.05,3.05,.15,glass,A,-Math.PI/2);
 for(const [x,z] of [[-2.65,6.82],[1.1,6.82],[5.0,6.82],[8.5,6.65],[-4.0,3.2]]){const col=new T.Mesh(new T.CylinderGeometry(.49,.53,3.42,24),mat(gray));col.name='zx-round-arcade-column';col.position.set(x,1.71,z);A.add(col)}
 for(const [y,c] of [[2.84,'#f5efe5'],[2.91,'#d84a37'],[3.04,'#f6f0e9'],[3.12,'#19794b'],[3.27,'#f6f0e9'],[3.36,'#e99539']]){box('zx-shop-belt',3.05,y,6.93,12.1,.105,.52,c,A);box('zx-shop-belt-return',-3.1,y,4.72,4.6,.105,.48,c,A,-Math.PI/2)}
 box('zx-shop-fascia-cap',3.05,3.47,6.93,12.17,.14,.57,white,A);
 // Street-observed corner fascia and sign; use simple text, not a copied corporate logo.
 text('zx-store-identification','7-ELEVEN',3.05,3.21,7.22,2.7,.30,'#f9f6ed',0,A);
 const H=new T.Group();H.name='zx-hall-floor';H.userData.floor=2;s.add(H);
 box('zx-second-floor-edge',3.0,3.65,7.02,12.15,.20,.30,white,H);
 // Separate red/white church sign near left vertical masonry pole. Do not claim unknown lower text.
 const S=new T.Group();S.name='zx-projecting-sign';S.position.set(-2.8,0,6.65);s.add(S);
 box('zx-hall-signboard',0,4.44,.88,.40,7.4,1.16,'#f4eee6',S);
 box('zx-sign-red-foot',0,4.44,.88,.42,.89,1.18,'#a83c43',S);
 for(let sign of [-1,1]){text(sign===1?'zx-hall-name':'zx-hall-name-return','台中市召會',sign*.217,8.46,.88,.99,5.18,'#a43e38',sign*Math.PI/2,S,true)}
 // Image confirms red lower section, but small lettering is not legible. No made-up words here.
 box('zx-sign-bracket',0,11.6,.4,.28,.12,1.1,iron,S);
 // 2024-10 Fuxin Street photo: side entrance with actual double perforated silver door, 2F plaque,
 // separate dark covered parking bay to its right, side square pillars and mailbox bank.
 const D=new T.Group();D.name='zx-side-access';s.add(D);
 // Right facade x=8.6: front from the street, door behind the column line.
 box('zx-side-recess-wall',7.0,0,2.25,5.7,3.25,.30,white,D,Math.PI/2);
 box('zx-side-silver-door',7.21,.10,2.6,2.4,2.50,.18,'#b5b7b1',D,Math.PI/2);
 for(let p of [-1,1])for(let row=0;row<2;row++){
  box('zx-perforated-panel',7.32,.29+row*1.16,2.6+p*.59,1.0,.91,.04,'#454d4b',D,Math.PI/2);
  for(let i=0;i<9;i++)box('zx-panel-grid',7.35,.30+row*1.16+i*.11,2.6+p*.59,1.0,.024,.028,'#a7aaa4',D,Math.PI/2);
  for(let j=0;j<9;j++)box('zx-panel-grid',7.35,.29+row*1.16,2.13+p*.59+j*.106,.022,.91,.029,'#a7aaa4',D,Math.PI/2);
 }
 box('zx-door-center-stile',7.38,.1,2.6,.067,2.50,.08,'#d3d4cf',D);
 for(let j=0;j<2;j++)box('zx-door-handle',7.45,1.14,2.46+j*.29,.12,.26,.075,'#999c96',D);
 box('zx-side-floor-plate',7.24,1.24,3.98,.23,.86,.045,'#c2bcaa',D,Math.PI/2);
 text('zx-side-floor-marker','2F',7.28,1.42,3.98,.21,.30,'#ae4243',Math.PI/2,D);
 for(let r=0;r<3;r++)for(let j=0;j<4;j++)box('zx-mailbox-bank',7.23,.85+r*.26,.9-j*.26,.23,.23,.095,'#a3a6a0',D,Math.PI/2);
 for(let z of [5.25,.05,-4.3])box('zx-square-side-column',8.86,0,z,.65,3.45,.66,white,D);
 box('zx-side-overhang',7.9,3.23,.20,2.60,.32,11.40,white,D);
 const V=new T.Group();V.name='zx-side-parking-recess';s.add(V);
 box('zx-parking-back',6.74,0,-2.20,.22,3.05,4.0,dark,V);box('zx-parking-floor',7.5,.01,-2.2,2.9,.10,4.0,'#bdbab2',V);
 box('zx-side-ceiling-dark',7.60,3.10,-2.2,2.70,.08,4.10,'#666a65',V);
 if(context){const C=new T.Group();C.name='zx-context';s.add(C);box('zx-pavement',0,-.21,0,42,.14,46,'#b5b2a8',C);box('zx-road-front',0,-.09,16.1,48,.08,12.1,'#717779',C);box('zx-road-side',16.8,-.08,0,12.2,.08,46,'#717779',C);box('zx-neighbor',-13.2,0,-1.9,7.5,15.4,12.2,'#b4a99a',C);for(let j=0;j<2;j++){let x=24,z=5+j*7;rod('zx-campus-tree',[x,0,z],[x,6,z],.25,'#625747',C);for(let k=0;k<7;k++){let o=new T.Mesh(new T.IcosahedronGeometry(1.7,1),mat(['#63834c','#49734a','#597e49'][k%3]));o.position.set(x+Math.cos(k*2.4),5.8+k%3,z+Math.sin(k*2.4));C.add(o)}}}
 if(mapAligned){const world=new T.Group();s.rotation.y=203*Math.PI/180;s.position.set(4.2,0,5.4);world.add(s);return {s:world,mats:[]}}
 return {s,mats:[]}
}