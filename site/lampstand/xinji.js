import * as T from '../vendor/three/three.module.min.js'
// Street frontage: Google 2023-03 and 2026-06 public panorama, Commons 2013 tower/2019 entrances.
// District gazette confirms 22 above-ground, five below; geometry dimensions are estimates.
export function xinji(context=false){
 const s=new T.Group(),materials=new Map(),stone='#b2ada0',edge='#a9a69a',metal='#657371',dark='#243938',teal='#659c99'
 function mat(c){if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.65,metalness:c===teal?.18:.05}));return materials.get(c)}
 function box(n,x,y,z,w,h,d,c,p=s){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.name=n;m.position.set(x,y+h/2,z);p.add(m);m.castShadow=m.receiveShadow=true;return m}
 function letter(n,word,x,y,z,w,h,ink,rotation=0){let m=new T.MeshBasicMaterial({color:ink,transparent:true})
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold 158px "Microsoft JhengHei","Noto Serif CJK TC",serif';g.fillText(word,512,128,995);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}
 const f=new T.Mesh(new T.PlaneGeometry(w,h),m);f.name=n;f.userData.text=word;f.position.set(x,y,z);f.rotation.y=rotation;s.add(f);return f}
 const tower=new T.Group();tower.name='xj-tower';tower.userData.storeys=22;tower.userData.basements=5;s.add(tower)
 const hs=[5.4,4.8,4.5,4.3,...Array(18).fill(4.0)]
 let y=0;
 for(let i=0;i<22;i++){
  const h=hs[i],floor=new T.Group();floor.name='xj-floor';floor.userData.number=i+1;floor.position.y=y;tower.add(floor)
  if(i===3){box('floor-core-recess',0,0,-.95,36,h,23.1,stone,floor);box('terrace-left-return',-15.2,0,11.6,5.6,h,1.8,stone,floor);box('terrace-right-return',16.2,0,11.6,3.6,h,1.8,stone,floor)}else box('floor-core',0,0,0,36,h,25,stone,floor)
  const colors=['#659b98','#6da4a0','#609591','#72a8a3']
  if(i>=2){
   for(let k of [-1,1]){
    if(i!==3||k<0)for(let j=0;j<16;j++){let x=-11.95+j*1.78;box('front-glass-panel',x,.32,k*12.57,1.71,h-.84,.14,colors[(i+j)%4],floor)}
    for(let j=0;j<12;j++){let z=-11.0+j*2;box('side-glass-panel',k*18.06,.37,z,.14,h-1.05,1.89,colors[(i+j+2)%4],floor)}
    box('front-stone-spandrel',2.0,h-.50,k*12.67,29.7,.5,.18,edge,floor)
    box('side-stone-spandrel',k*18.12,h-.50,0,.18,.5,25,edge,floor)
    if(i!==3||k<0)for(let j=0;j<17;j++)box('glass-mullion',-12.84+j*1.78,.31,k*12.69,.037,h-.82,.035,metal,floor)
    for(let j=0;j<13;j++)box('side-mullion',k*18.13,.36,-12+j*2,.034,h-1.04,.04,metal,floor)
    box('left-stone-band',-15.3,0,k*12.68,5.2,h,.27,stone,floor)
    for(let j=0;j<5;j++)box('stone-joint',-17.82+j*1.28,.05,k*12.83,.024,h-.10,.016,'#797d73',floor)
   }
  }
  y+=h
 }
 box('xj-roof-parapet',0,y,0,36.6,1.25,25.6,edge,tower)
 // The photo shows a dark, inset horizontal band near the top framed in pale stone, not a blue glass slab.
 box('xj-top-inset',1.9,y-6.25,12.84,25.6,3.6,.20,'#253a3a',tower)
 box('xj-top-head',1.9,y-2.7,13.06,26.1,.65,.40,stone,tower)
 for(let j=0;j<12;j++)box('xj-top-inset-mullion',-10.2+j*2.2,y-6.25,12.97,.075,3.6,.08,metal,tower)
 // Broad lower facade, glazed lobby, stone pier and recessed horizontal terrace strip.
 box('xj-podium-glazing',0,.15,12.65,35.5,9.95,.29,'#427a71')
 for(let i=0;i<=16;i++)box('xj-podium-vertical-frame',-17.65+i*2.2,.18,12.86,.075,9.9,.18,dark)
 for(let z of [3.4,6.8,9.5])box('xj-podium-horizontal-frame',0,z,12.87,35.5,.085,.19,metal)
 box('xj-recessed-lower-band',1.2,15.15,10.68,25.8,3.35,.19,'#365955')
 for(let i=0;i<13;i++)box('xj-terrace-window-mullion',-11.5+i*2.04,15.15,10.81,.07,3.35,.07,metal)
 box('xj-terrace-sill',1.2,14.70,11.72,25.8,.24,2.0,edge)
 box('xj-podium-stone-frame',0,10.4,13.4,36.4,2.4,1.35,stone)
 const beam=box('xj-canopy-beam',0,10.25,15.5,36.8,.38,4.5,'#7a8782')
 for(let i=0;i<9;i++){box('xj-canopy-glass',-16.25+i*4.05,10.64,15.4,3.6,.13,4.15,'#b3cbd0');box('xj-canopy-rib',-18+i*4.05,10.45,15.4,.16,.24,4.65,metal)}
 box('xj-address-pier',9.0,0,13.36,2.9,10.4,1.20,stone)
 for(let j=0;j<8;j++)box('xj-address-pier-joint',9.0,1.20*j,14.0,2.87,.021,.012,'#6c7169')
 letter('xj-address-text','466 462 460',9,2.75,14.01,2.68,.42,'#a48141')
 letter('xj-address-caption','信義路四段',9,3.15,14.01,2.2,.32,'#a48141')
 // True circular revolving glass entrance under curved blue fascia. Glass and metal frames modelled separately.
 const door=new T.Group();door.name='xj-revolving-door';door.position.set(3.75,0,13.85);s.add(door)
 const gl=new T.MeshStandardMaterial({color:'#b7e2e1',transparent:true,opacity:.38,roughness:.18,metalness:.05,side:T.DoubleSide,depthWrite:false})
 const cylinder=new T.Mesh(new T.CylinderGeometry(1.84,1.84,3.25,40,1,true),gl);cylinder.position.y=1.65;door.add(cylinder)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;box('xj-door-frame',1.82*Math.sin(a),0,1.82*Math.cos(a),.08,3.25,.08,metal,door)}
 for(let i=0;i<4;i++){const a=i*Math.PI/2,r=new T.Mesh(new T.BoxGeometry(1.74,2.95,.045),gl);r.position.set(.87*Math.sin(a),1.50,.87*Math.cos(a));r.rotation.y=Math.PI/2-a;door.add(r)}
 const roof=new T.Mesh(new T.CylinderGeometry(1.99,1.99,.40,48),mat('#1265a5'));roof.name='xj-blue-canopy';roof.position.y=3.44;door.add(roof)
 const rim=new T.Mesh(new T.TorusGeometry(1.85,.055,10,40),mat(metal));rim.rotation.x=Math.PI/2;rim.position.y=.07;door.add(rim)
 const red=new T.Mesh(new T.CircleGeometry(1.7,40),mat('#a35357'));red.rotation.x=-Math.PI/2;red.position.y=.026;door.add(red)
 letter('xj-blue-sign','信基大樓',3.75,3.45,15.87,3.45,.46,'#ffffff')
 for(const x of [.86,6.64]){box('xj-flank-glass-door',x,.08,13.03,1.35,3.18,.13,'#284746');box('xj-flank-handle',x+.30,1.18,13.14,.05,.52,.08,metal)}
 // Tall atrium X-bracing to the right of address pier observed in street panoramas.
 const brace=new T.Group();brace.name='xj-atrium-xbrace';s.add(brace)
 box('xj-atrium-glass',13.8,.28,12.91,6.3,9.62,.12,'#508984',brace)
 for(let i=0;i<3;i++)box('xj-atrium-frame',10.7+i*3.1,.25,13.01,.10,9.65,.14,metal,brace)
 for(let a of [-1,1]){const m=box('xj-cross-strut',13.8,4.95-5.55,13.06,.15,11.1,.18,'#a4afa9',brace);m.position.y=5.12;m.rotation.z=a*.57}
 // Adjacent bank frontage is distinct and signage changed over time; no tenant logo or private details.
 box('xj-adjacent-retail-entry',-10.8,.12,13.03,5.2,3.4,.12,'#273b38')
 box('xj-adjacent-retail-canopy',-10.8,3.45,13.6,5.6,.42,1.5,'#364b50')
 // 466 side-door photo (2019): stone, two glass double doors, green sign. Exact lateral offset estimated.
 const side=new T.Group();side.name='xj-side-entrance';side.position.set(18.20,0,-4.8);side.rotation.y=Math.PI/2;s.add(side)
 for(const x of [-2.2,2.2]){
  box('xj-side-door-glass',x,.04,.08,3.42,3.5,.12,'#2e4543',side)
  for(const dx of [-1.71,0,1.71])box('xj-side-door-frame',x+dx,.04,.18,.08,3.5,.12,metal,side)
  box('xj-side-door-top',x,3.53,.18,3.5,.10,.12,metal,side)
  for(const dx of [-.19,.19])box('xj-side-door-handle',x+dx,1.02,.23,.065,.72,.09,'#b3b6b2',side)
 }
 for(let x=-5.4;x<=5.4;x+=1.08){box('xj-side-stone-joint-top',x,3.62,.13,.022,1.68,.022,'#71766f',side);if(x< -4.0||x>4.0||Math.abs(x)<.48)box('xj-side-stone-joint',x,0,.13,.022,3.62,.022,'#71766f',side)}
 for(let z of [3.58,5.27])box('xj-side-stone-horizontal',0,z,.14,10.8,.019,.023,'#71766f',side)
 box('xj-side-466-plaque',-4.5,3.40,.16,.75,.34,.07,'#358b92',side)
 letter('xj-side-466-number','466',18.47,3.57,-.30,.62,.23,'#ffffff',Math.PI/2)
 box('xj-side-green-sign',2.2,3.75,.20,3.55,.6,.14,'#287a55',side)
 letter('xj-side-label','臺灣福音書房',18.5,4.05,-7.0,3.34,.44,'#ffffff',Math.PI/2)
 // Ground plane within hall only; neighboring context and public road shown only in standalone view.
 box('xj-front-paving',0,-.06,14.62,39.5,.06,8.7,'#bcb8ab')
 for(let j=0;j<14;j++)box('xj-paving-joint',0,0,10.4+j*.62,39.4,.01,.03,'#9c9b91')
 if(context){
  box('xj-context-ground',0,-.25,0,105,.16,79,'#b9b9b1');box('xj-road',0,-.07,33,105,.07,23,'#6a7276')
  box('xj-cycleway',0,.01,21.7,105,.015,3.4,'#73938b')
  const neighborContext=new T.Group();neighborContext.name='xj-neighbor-context';s.add(neighborContext)
  box('xj-context-neighbor',28.3,0,-2,17,98,25,'#c1b6a6',neighborContext)
  for(let i=0;i<26;i++)for(let j=0;j<5;j++)box('xj-context-window',21.75+j*3.2,1.0+i*3.6,10.58,1.57,1.6,.12,'#6d7774',neighborContext)
 }
 return {s,mats:[]}
}