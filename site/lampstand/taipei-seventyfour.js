import * as T from '../vendor/three/three.module.min.js';
// 首都大樓公共西、南外觀；2025-01/02 街景與 2020-09 業主入口照交叉核對。
export function taipeiSeventyfour(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 const gray='#aeb5b4',frame='#919793',glass=['#53616a','#74838a','#a3aaa7','#8d9695'],dark='#252b2d',base='#a8a094',pink='#967c78',cream='#d3c8b9',black='#313334';
 s.userData={sharedHost:true,hallFloor:-1,hostLevels:14,hostBasements:2,unitBoundaryVerified:false,publicFrontageVerified:true,roofScriptureVerified:false,footprintSurveyed:false,streetDate:'2025-02',ownerEntranceDate:'2020-09'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 const lightMats=new Map();function glow(n,x,y,z,w,h,d,c,p){const q=box(n,x,y,z,w,h,d,c,p);if(!lightMats.has(c))lightMats.set(c,new T.MeshBasicMaterial({color:c}));q.material=lightMats.get(c);return q}
 const W=36,D=49,F=D/2,H=44.4,G=5.4;
 const U=group('t74-shared-capital-building');U.userData.isHall=false;box('t74-upper-gray-concrete',0,G,0,W,H-G,D,gray,U);box('t74-ground-warm-gray-wall',0,0,0,W,G,D,base,U);
 // West side: deep boxed window frames, alternating sliding panes and metal screens.
 for(let j=0;j<13;j++){
  const Y=G+.5+j*2.94,row=group('t74-west-window-row',U);
  for(let i=0;i<9;i++){const x=-15.2+i*3.8;const rim=box('t74-west-projected-stone-window-frame',x,Y,F+.13,2.27,1.88,.35,frame,row);box('t74-west-recessed-pane',x,Y+.19,F+.33,1.89,1.49,.08,glass[(i*3+j)%glass.length],row);box('t74-west-pale-frame-sill',x,Y+.08,F+.43,2.15,.12,.22,'#aaa99e',row);if((i+j)%3===0){box('t74-west-aluminum-mullion',x,Y+.20,F+.40,.05,1.47,.04,'#c7c8c1',row);for(let k=0;k<7;k++)box('t74-west-security-bar',x-.76+k*.254,Y+.22,F+.47,.025,1.39,.027,'#c1c3bc',row)}else if((i+j)%3===1)box('t74-west-window-mullion',x,Y+.24,F+.39,.06,1.40,.06,'#d6d6cb',row);}
  box('t74-horizontal-concrete-panel-joint',0,Y-.33,F+.028,W,.032,.035,'#92938c',U);
  // South-corner swooping concrete eyebrows, repeated vertically as observed from street.
  const eave=group('t74-south-curved-eave',U);box('t74-south-corner-window',W/2+.05,Y+.17,F-2.3,.15,1.55,3.1,glass[j%4],eave);
  box('t74-south-corner-mullion',W/2+.18,Y+.18,F-2.3,.11,1.53,.06,'#babcb8',eave);
  const vs=[],idx=[];for(let k=0;k<=24;k++){const t=k/24,z=F-4.25+4.25*t,x=W/2+.12+.82*Math.sin(Math.PI*t),y=Y+.03+.33*(1-Math.sin(Math.PI*t));vs.push(W/2+.015,y,z,x,y,z,W/2+.015,y+.19,z,x,y+.19,z);if(k<24){const a=k*4,b=a+4;idx.push(a,a+1,b+1,a,b+1,b,a+2,b+3,a+3,a+2,b+2,b+3,a+1,a+3,b+3,a+1,b+3,b+1,a,a+2,b+2,a,b+2,b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx);g.computeVertexNormals();const e=new T.Mesh(g,mat('#a3aaa7'));e.name='t74-south-shaped-concrete-eyebrow';e.material.side=T.DoubleSide;eave.add(e);
  // Only seen lower south wall and vertical window columns; not a conjectured rear elevation.
  if(j<11){for(const z of [-13,-2,8]){box('t74-south-small-window-frame',W/2+.08,Y+.12,z,.27,1.66,1.74,frame,U);box('t74-south-small-pane',W/2+.24,Y+.28,z,.08,1.31,1.39,glass[(j+1)%4],U)}}
 }
 for(let i=0;i<11;i++)box('t74-west-vertical-panel-joint',-17.7+i*3.53,G,F+.02,.023,H-G,.025,'#a1a29a',U);
 box('t74-shared-flat-roof-edge',0,H-.22,F+.08,W,.22,.24,'#9e9e95',U);
 box('t74-west-tan-horizontal-belt',0,3.7,F+.07,W,1.5,.17,'#aba49a',U);
 box('t74-west-pale-weathered-strip',0,2.92,F+.10,W,.29,.18,'#d2d1c8',U);
 for(const x of [-12.8,-4.8,4.6])box('t74-brown-stone-ground-pier',x,.07,F+.22,.92,2.75,.29,pink,U);
 // Verified entrance near the south corner of west face.
 const E=group('t74-owner-verified-entry');E.userData={isHall:true,ownerPhotoDate:'2020-09',streetDate:'2025-02'};const X=12.2;
 box('t74-black-portal',X,.02,F+.30,5.45,3.82,.65,'#343839',E);
 box('t74-portal-door-recess',X-.22,.04,F+.66,3.55,2.76,.08,'#20292c',E);
 const door=group('t74-vertical-slat-door',E);
 for(let i=0;i<29;i++)box('t74-door-vertical-slat',X-1.91+i*.118,.11,F+.73,.060,2.59,.065,i%3===0?'#37464d':'#232e32',door);
 for(const x of [X-.32,X-.16])box('t74-door-handle',x,1.04,F+.82,.043,.49,.055,'#b7c3c7',door);
 box('t74-left-intercom',X-2.22,1.02,F+.72,.19,.34,.085,'#b9b9ac',E);
 for(let i=0;i<2;i++)glow('t74-entrance-downlight',X-.8+i*1.55,2.88,F+.78,.12,.07,.13,'#c7e7ff',E);
 const C=group('t74-dark-canopy',E);
 box('t74-canopy-black-roof',X,3.76,F+1.94,6.15,.12,3.48,dark,C);
 for(let i=0;i<7;i++){const x=X-2.85+i*.95;for(let k=0;k<4;k++){const p=t=>[x,3.72-.07*Math.sin(Math.PI*t),F+.30+t*3.40];rod('t74-canopy-curved-dark-rib',p(k/4),p((k+1)/4),.065,'#3b4244',C)}}
 const panel=group('t74-pink-stone-panel',E);box('t74-pink-rectangular-wall-inset',X+3.18,.66,F+.23,1.28,2.27,.17,pink,panel);for(const y of [.59,2.93])box('t74-panel-pale-horizontal-border',X+3.18,y,F+.34,1.34,.12,.08,cream,panel);
 const L=group('t74-current-led',E);L.userData={textVerified:false,photoDate:'2025-02'};box('t74-led-housing',X-.24,2.97,F+.80,3.13,.69,.14,dark,L);
 // Only the observed multicolour illumination; intentionally no invented words.
 for(let j=0;j<7;j++)for(let i=0;i<42;i++){const col=j<2?'#4d90d4':(i%8<4?'#d76d68':'#74abdf');if((i*7+j*13)%11>3)glow('t74-led-unreadable-colour-cell',X-1.69+i*.071,3.09+j*.067,F+.894,.038,.036,.012,col,L)}
 // 2020 owner photo: illuminated white perimeter and sign, overexposed glyphs not transcribed.
 const hist=group('t74-historical-owner-lighting',E);hist.visible=false;hist.userData={photoDate:'2020-09',textVerified:false};
 for(const x of [X-2.54,X+2.54])glow('t74-2020-white-portal-edge',x,.16,F+.79,.065,3.47,.04,'#e0f4ff',hist);glow('t74-2020-white-top-edge',X,3.57,F+.79,5.11,.06,.04,'#e0f4ff',hist);
 for(let i=0;i<11;i++)glow('t74-2020-overexposed-white-sign-light',X-1.7+i*.33,3.23,F+.81,.21,.26,.04,'#dbf2ff',hist);
 // Beside entrance: three-sided planter beds, unblocked approach, and separate green canopy.
 function planter(x,z,w,p){box('t74-gray-rectangular-planter',x,.02,z,w,.42,.82,'#8a938e',p);box('t74-planter-soil',x,.44,z,w-.16,.04,.65,'#5f5f4b',p);for(let i=0;i<Math.ceil(w/.45);i++){for(let j=0;j<4;j++){const q=new T.Mesh(new T.IcosahedronGeometry(.23,1),mat((i+j)%2?'#497e43':'#678b4b'));q.position.set(x-w/2+.24+i*.44+Math.sin(j*2.7+i)*.12,.62+j*.07,z+Math.cos(j*3.1+i)*.14);q.scale.set(1.02,.99,.80);q.name='t74-planter-plant';p.add(q)}}}
 const P=group('t74-ground-planters');P.userData.isHall=false;for(const x of [-14,-10,-7,-3,1,5.2,8.1,16.3])planter(x,F+1.36,2.1,P);
 box('t74-public-gray-sidewalk',0,-.07,F+1.9,W,.065,4.2,'#b8b8ae',P);
 const N=group('t74-unrelated-west-green-awning');N.userData.isHall=false;box('t74-neighbor-glass-door',6.8,.02,F+.18,3.25,2.37,.12,'#4f6465',N);const aw=box('t74-neighbor-green-sloped-awning',6.8,2.60,F+.88,4.3,.14,1.65,'#698175',N);aw.rotation.x=.22;
 const S=group('t74-unrelated-south-storefronts');S.userData.isHall=false;
 if(context){box('t74-south-corner-store-cream',W/2+.13,.05,F-3.75,.20,3.56,7.5,'#c2aa78',S);box('t74-south-independent-brown-fascia',W/2+.28,3.08,F-3.75,.32,1.0,7.5,'#9c8364',S);for(const z of [F-1.8,F-3.55,F-5.25])box('t74-south-independent-store-window',W/2+.28,.35,z,.08,2.5,1.53,'#687778',S);box('t74-south-neighbor-red-banner',W/2+.30,3.08,F-11.45,.32,1.0,7.6,'#a65d62',S);box('t74-south-neighbor-dark-door',W/2+.22,.06,F-11.4,.16,2.66,5.85,'#4b4a45',S)}
 return {s}
}
