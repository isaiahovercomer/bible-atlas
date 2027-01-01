import * as T from '../vendor/three/three.module.min.js';
// New Taipei 32: 2025 street and public entrance photographs; shared A tower only.
export function newtaipeiShiji(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}




const W=44,Dep=41,F=Dep/2,H=63,clad='#b6bec0',stone='#b7a58f',base='#574641',goldGlass='#767e3e',silver='#9ba5a6',darkGlass='#343e43',trim='#828b8e';
s.userData={documentedHallFloor:5,documentedUnit:'5樓之8',registeredFloors:18,registeredBasements:4,unitVerified:false,publicEntrancePhotoVerified:true,entrancePhotoDate:'2025-09',roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false};
const P=group('sj-shared-a-host',s);P.userData.isHall=false;
box('sj-a-host-core',0,0,0,W-1.2,H,Dep-1.2,clad,P);
function glassPanel(n,x,y,z,w,h,p,c=goldGlass,cols=3,rows=3){let q=group(n,p);box('sj-glass-reflection',x,y,z,w,h,.08,c,q);for(let j=0;j<=cols;j++)box('sj-glass-mullion',x-w/2+j*w/cols,y,z+.065,.075,h,.08,trim,q);for(let j=0;j<=rows;j++)box('sj-glass-transom',x,y+j*h/rows,z+.065,w,.075,.08,trim,q);return q}
function face(name,a,depth,width){const q=group(name,P);q.rotation.y=a;q.position.set(Math.sin(a)*depth,0,Math.cos(a)*depth);
 // 2025 streetviews: dark plinth, tall stone piers and recessed golden-green panes on the shared podium.
 for(let j=0;j<7;j++){let x=-width/2+1+j*(width-2)/6;box('sj-brown-pier-base',x,0,.20,1.72,2.25,.95,base,q);box('sj-beige-stone-pier',x,2.25,.20,1.72,8.0,.95,stone,q);for(let y of [4.6,7.1,9.75])box('sj-stone-joint',x,y,.70,1.72,.035,.02,'#958678',q)}
 for(let j=0;j<6;j++){let x=-width/2+1+(j+.5)*(width-2)/6,bay=(width-2)/6-1.76;glassPanel('sj-podium-upper-glass',x,4.0,.10,bay,6.15,q,goldGlass,3,4);glassPanel('sj-lobby-bay',x,.30,-.03,bay,3.55,q,darkGlass,3,2);}
 // Square metal cladding and repetitive curtain-wall bands; upper floor locations are approximate, not claimed as an exact unit.
 for(let fl=0;fl<15;fl++){let y=10.30+fl*3.48;for(let j=0;j<14;j++){const x=-width/2+(j+.5)*width/14;const outer=j===0||j===13,center=j===6||j===7,band=!outer&&!center;box('sj-metal-panel',x,y,.045,width/14-.037,3.45,.12,clad,q);if(band){const c=['#83884a','#9a9b57','#697d53','#848d60'][(fl*3+j)%4];box('sj-gold-green-glass',x,y+.13,.13,width/14-.19,3.18,.08,c,q);box('sj-upper-middle-transom',x,y+1.7,.19,width/14-.19,.055,.035,trim,q);}else if(fl%3!==0)box('sj-square-inset-window',x,y+.72,.14,width/14-.80,1.08,.08,'#9b9a64',q);}}
 for(let j=1;j<14;j++){const x=-width/2+(j+.5)*width/14;if(j!==6&&j!==7&&j!==13)box('sj-upper-vertical-mullion',x,10.43,.19,.055,52.0,.04,trim,q);}box('sj-silver-roof-edge',0,H-.35,.18,width,.62,.55,silver,q);
 return q;
}
const front=face('sj-west-street-facade',0,F,W),south=face('sj-south-plaza-facade',Math.PI/2,W/2,Dep),north=face('sj-north-facade',-Math.PI/2,W/2,Dep),rear=face('sj-unverified-rear-envelope',Math.PI,F,W);rear.userData.detailsEstimated=true;
// A identifier is shared tower signage; CTBC independent bank storefront, no religious sign on external facade.
box('sj-a-marker-board',-18.1,2.68,.76,.90,1.12,.05,'#c1b7a7',front);letters('sj-a-marker','A',-18.1,3.24,.81,.68,.76,'#353d3d',front);
const bank=group('sj-ctbc-separate',south);bank.userData.isHall=false;for(let x of [-11.9,-5.3]){box('sj-bank-green-sign',x,3.0,.20,4.5,.75,.16,'#387d72',bank);letters('sj-bank-label','中國信託銀行',x,3.39,.30,4.25,.48,'#e8eae0',bank);}
box('sj-roof-surface',0,H-.25,0,W-.5,.35,Dep-.5,'#888d8b',P);for(let z of [-F+.55,F-.55])box('sj-roof-parapet',0,H,z,W-.7,.95,.46,'#b6b9b8',P);for(let x of [-W/2+.55,W/2-.55])box('sj-roof-parapet',x,H,0,.46,.95,Dep-1.3,'#b6b9b8',P);
const roof=group('sj-roof-equipment',P);roof.userData.approximate=true;for(let [x,z,w,d,h] of [[-2,0,8,12,2.7],[4,-6,6,8,1.7],[-8,5,5,6,1.8],[3,7,4,4,1.2]])box('sj-satellite-equipment-mass',x,H,z,w,h,d,'#999c97',roof);
const C=group('sj-neighbor-context',s);C.visible=context;C.userData.isHall=false;
box('sj-plaza-paving',31,-.09,0,16,.09,Dep+4,'#b8b1a2',C);for(let x=24;x<39;x+=.86)box('sj-plaza-paving-joint',x,0,0,.018,.012,Dep+4,'#94938a',C);
for(let z of [-15,-7,3,13]){box('sj-public-planter',27,0,z,2.4,.42,2.4,'#c2c2ad',C);box('sj-tree-trunk',27,.4,z,.24,3.2,.24,'#776550',C);const b=new T.Mesh(new T.IcosahedronGeometry(1,2),mat('#698259'));b.position.set(27,4.1,z);b.scale.set(1.6,1.5,1.65);C.add(b)}
// Independent photo vignette, not placed on an invented part of the 5F plan. Hidden in city/map model.
const E=group('sj-five-floor-photo-entrance',s);E.visible=false;E.userData.photoDate='2025-09';E.userData.interiorPlanVerified=false;
box('sj-corridor-wall',-1.12,0,-.24,3.91,3.0,.30,'#e4e4df',E);box('sj-corridor-wall',2.84,0,-.24,.47,3.0,.30,'#e4e4df',E);box('sj-corridor-lintel',1.75,2.77,-.24,1.70,.23,.30,'#e4e4df',E);
box('sj-horizontal-wall-trim',-1.12,.91,-.075,3.91,.25,.035,'#a0a6a6',E);box('sj-horizontal-wall-trim',2.84,.91,-.075,.47,.25,.035,'#a0a6a6',E);
box('sj-corridor-tile-floor',0,-.075,1.05,6.15,.075,3.2,'#a1a7a5',E);for(let j=-3;j<=3;j++){box('sj-floor-tile-joint',j*.84,.001,1.05,.016,.008,3.2,'#777f7e',E)}for(let z=-.25;z<2.7;z+=.75)box('sj-floor-tile-joint',0,.001,z,6.15,.008,.016,'#777f7e',E);
box('sj-drop-ceiling',0,2.99,.54,6.15,.10,2.0,'#efefea',E);for(let x=-2.8;x<3;x+=.60)box('sj-ceiling-grid',x,2.972,.54,.028,.02,2.0,'#b2b8b8',E);for(let z=-.42;z<1.5;z+=.6)box('sj-ceiling-grid',0,2.972,z,6.15,.02,.028,'#b2b8b8',E);
const acrylic=box('sj-acrylic-plaque',-.77,1.37,-.033,1.42,.84,.025,'#cbd7d9',E);acrylic.material=new T.MeshStandardMaterial({color:'#d8edee',transparent:true,opacity:.47,roughness:.18,metalness:.10,depthWrite:false});
for(let x of [-1.39,-.15])for(let y of [1.45,2.13]){const o=new T.Mesh(new T.CylinderGeometry(.055,.055,.045,20),mat('#a8b0b0'));o.rotation.x=Math.PI/2;o.position.set(x,y,.003);E.add(o);}
for(let [n,t,y] of [['sj-name-line1','新北市召會',2.03],['sj-name-line2','第三十二會所',1.79],['sj-name-line3','世紀會所',1.55]])letters(n,t,-.77,y,.008,1.23,.21,'#315b9b',E);
box('sj-wood-plaque',-2.10,1.34,-.015,.47,.94,.055,'#9e7850',E);letters('sj-wood-right','極大的奧祕',-1.98,1.81,.02,.17,.79,'#312d25',E,true);letters('sj-wood-left','基督與召會',-2.22,1.81,.02,.17,.79,'#312d25',E,true);
const D=group('sj-doorway',E);box('sj-door-dark-recess',1.75,.03,-.36,1.58,2.65,.06,'#5d6467',D);for(let x of [.94,2.56])box('sj-door-silver-jamb',x,0,.035,.11,2.78,.17,'#ced2d2',D);box('sj-door-silver-head',1.75,2.68,.035,1.70,.11,.17,'#ced2d2',D);
const leaf=group('sj-frosted-door',D);leaf.position.set(2.49,.03,.09);leaf.rotation.y=.37;box('sj-frosted-glass',-.58,.03,.02,1.13,2.54,.045,'#c3cdcb',leaf);for(let x of [-1.17,-.015])box('sj-silver-door-frame',x,0,.025,.045,2.64,.085,'#d4d8d7',leaf);for(let y of [0,2.59])box('sj-silver-door-frame',-.58,y,.025,1.19,.055,.085,'#d4d8d7',leaf);
emblem('sj-frosted-round-emblem-approx',-.58,1.52,.052,.32,'#e1e6e4',leaf);rod('sj-door-pull',[-1.03,1.00,.09],[-1.03,1.82,.09],.036,'#4e5657',leaf);box('sj-black-threshold-mat',1.76,.007,.58,1.88,.028,.76,'#353d3b',D);
return {s,w:W,d:Dep,h:H,footprint:[W,Dep]};
}