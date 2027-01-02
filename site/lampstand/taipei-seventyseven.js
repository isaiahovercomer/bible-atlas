import * as T from '../vendor/three/three.module.min.js';
// 晴園共享華廈：2025-01四角度、2020與2022歷史街景；B1會所外掛牌與專屬入口未能證實。
export function taipeiSeventyseven(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),white='#d4d7cf',cream='#c0b9a9',gray='#777b78',dark='#414c50',steel='#b6b9b1',glass=['#688083','#83989b','#788b8e','#a0aeaa'];
 s.userData={sharedHost:true,hallFloor:-1,hostLevelsApprox:10,hostLevelsVerified:false,hallSignVerified:false,exactB1EntranceVerified:false,roofScriptureVerified:false,unitBoundaryVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2025-01'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85}));return mats.get(c)}
 const tileMats=new Map();
 function tiled(c,w,h){const k=c+'-'+Math.round(w*3)+'-'+Math.round(h*3);if(tileMats.has(k))return tileMats.get(k);if(typeof document==='undefined')return mat(c);
 const cv=document.createElement('canvas');cv.width=cv.height=32;const g=cv.getContext('2d');g.fillStyle=c;g.fillRect(0,0,32,32);g.strokeStyle='#98998e';g.lineWidth=1;g.strokeRect(.5,.5,31,31);g.strokeStyle='#e9e8dd';g.strokeRect(1.5,1.5,29,29);
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(Math.max(1,w*3.7),Math.max(1,h*3.7));tex.anisotropy=4;const m=new T.MeshStandardMaterial({map:tex,roughness:.9});tileMats.set(k,m);return m;}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s,tile=false){const q=new T.Mesh(geo,tile?tiled(c,w,h):mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,rot=0){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*600));cv.height=Math.max(96,Math.round(h*600));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.94/t.length,cv.height*.85))+'px "Microsoft JhengHei",sans-serif';g.fillText(t,cv.width/2,cv.height/2,cv.width*.98);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.rotation.y=rot;q.userData.text=t;p.add(q);return q}
 function round(n,x,y,z,r,h,c,p,tile=false,theta=0,len=Math.PI*2){const q=new T.Mesh(new T.CylinderGeometry(r,r,h,48,1,false,theta,len),tile?tiled(c,Math.PI*2*r,h):mat(c));q.name=n;q.position.set(x,y+h/2,z);p.add(q);return q}
 const W=15.5,D=23.0,F=D/2,H=31.9,ground=3.12;
 const U=group('t77-shared-sunny-building');U.userData.isHall=false;box('t77-cream-tile-main-tower',0,0,0,W,H-.65,D,white,U,true);
 function frontWindow(x,y,w,p,c){box('t77-upper-white-window-frame',x,y,F+.08,w,1.48,.11,cream,p);box('t77-upper-dark-window-pane',x,y+.12,F+.16,w-.20,1.24,.07,c,p);box('t77-upper-window-mullion',x,y+.12,F+.23,.07,1.22,.035,steel,p)}
 // Central curved shallow slab and repeating horizontal bands on the street-facing elevation.
 for(let j=0;j<9;j++){const y=ground+j*3.03;const row=group('t77-street-upper-row',U);
  for(const [x,w] of [[-5.10,4.6],[5.1,4.6]]){box('t77-street-raised-wall-band',x,y-.04,F+.09,w,.17,.25,cream,row,true);box('t77-street-wide-projected-white-sill',x,y+1.86,F+.24,w,.23,.68,white,row,true);}
  const x=0,c=group('t77-front-central-curved-bay',row);
  frontWindow(x,y+.42,1.65,c,glass[j%4]);
  // Smooth semi-oval sill, built as a broad tiled bow using overlapping segments.
  for(let i=0;i<14;i++){const t=(i+.5)/14,xx=-1.36+t*2.72,dep=.20+.48*Math.sin(Math.PI*t),z=F+dep/2;box('t77-central-bow-slab-segment',xx,y+.10,z,.23,.56,dep,white,c,true)}
  for(const side of [-1,1]){const x=side*4.7,p=group('t77-front-side-window',row);
   if(j===0||((j+side)%3===0))frontWindow(x,y+.34,2.45,p,glass[(j+3+side)%4]);
   else box('t77-front-mostly-solid-tile-wall',x,y+.22,F+.055,3.6,1.62,.09,white,p,true);
   if(j===0){const r=group('t77-decorative-wrought-window-rail',p);for(let k=0;k<=8;k++)box('t77-black-window-rail-bar',x-1.14+k*.285,y+.20,F+.61,.026,.51,.035,'#404440',r);for(const yy of [.23,.68])box('t77-black-window-rail-edge',x,y+yy,F+.61,2.30,.035,.042,'#404440',r);for(const dx of [-.73,0,.73])for(let k=0;k<12;k++){const a=k*Math.PI/6,b=(k+1)*Math.PI/6;rod('t77-window-iron-scroll',[x+dx+.10*Math.cos(a),y+.45+.11*Math.sin(a),F+.64],[x+dx+.10*Math.cos(b),y+.45+.11*Math.sin(b),F+.64],.012,'#444842',r)}}
   if((j+side)%4===0||j===0){box('t77-face-ac',x+1.25,y+.27,F+.42,.92,.72,.48,'#d5d7cf',p);box('t77-ac-dark-fan',x+1.25,y+.43,F+.68,.59,.4,.045,'#757f7b',p)}
  }
 }
 // The river-facing facade has a rounded vertical tower, curved dark window bands and planter balconies.
 const TOWER=group('t77-riverside-rounded-tower',U);const tx=-W/2+.12,tz=2.20,R=2.07;
 round('t77-round-tower-core',tx,0,tz,R,H-.36,white,TOWER,true);
 for(let j=0;j<10;j++){const y=.89+j*2.99;round('t77-round-dark-glazed-band',tx,y,tz,R+.045,1.40,'#526367',TOWER,false);
  for(let k=0;k<18;k++){const a=(k/18)*Math.PI*2;const xx=tx+(R+.063)*Math.sin(a),zz=tz+(R+.063)*Math.cos(a);box('t77-round-window-mullion',xx,y,zz,.035,1.40,.032,'#596766',TOWER)}
  round('t77-round-tile-window-lintel',tx,y+1.40,tz,R+.07,.24,cream,TOWER,true);
 }
 round('t77-projecting-rounded-tower-roof',tx,H-1.10,tz,R+.64,1.06,white,TOWER,true);
 for(let j=0;j<9;j++){const y=ground+j*3.00;
  for(const z of [-4.4,7.1]){box('t77-river-wide-white-window-frame',-W/2-.08,y+.19,z,.12,1.72,4.6,cream,U);box('t77-river-wide-glazing',-W/2-.16,y+.32,z,.07,1.46,4.35,glass[(j+(z>0?1:2))%4],U);for(let k=0;k<3;k++)box('t77-river-window-mullion',-W/2-.21,y+.32,z-1.42+k*1.42,.06,1.46,.07,steel,U);
   for(let k=0;k<16;k++){const t=(k+.5)/16,zz=z-2.25+t*4.5,dep=.20+.59*Math.sin(Math.PI*t),x=-W/2-dep/2;box('t77-river-shallow-curved-planter-sill',x,y+.07,zz,dep,.45,.32,white,U,true)}
  }
  const z=-8.8;box('t77-river-angular-bay-frame',-W/2-.18,y+.36,z,.43,1.67,2.12,cream,U,true);box('t77-river-angular-bay-glass',-W/2-.42,y+.48,z,.07,1.41,1.90,glass[j%4],U);box('t77-river-angular-bay-sill',-W/2-.28,y+.27,z,.65,.13,2.20,'#a69e8d',U);
 }
 box('t77-roof-shared-low-parapet',0,H-.65,F+.04,W,.40,.30,white,U,true);
 // 3號 common entrance (not confirmed sole B1 entry).
 const E=group('t77-front-gray-granite');E.userData.isHall=null;box('t77-gray-granite-lower-front',1.25,0,F+.08,12.3,3.45,.32,gray,E);
 const X=-3.10;box('t77-common-glass-door',X,.14,F+.31,2.40,2.55,.12,'#37484c',E);box('t77-door-central-frame',X,.14,F+.39,.06,2.55,.09,'#a9aba0',E);box('t77-front-vertical-louver',X+1.33,.16,F+.37,.40,2.52,.13,'#aeb2a5',E);for(let i=0;i<18;i++)box('t77-louver-slat',X+1.33,.21+i*.135,F+.45,.36,.023,.04,'#737e78',E);
 box('t77-granite-left-address-panel',X-1.58,.06,F+.26,.80,2.73,.20,'#6d736f',E);
 box('t77-shared-address-3',X-1.58,1.62,F+.38,.48,.29,.10,'#b3ae9e',E);words('t77-address-3-text','3',X-1.58,1.77,F+.445,.36,.22,'#454d48',E);
 for(let i=0;i<3;i++)box('t77-metal-mailbox',X-1.10,1.38+i*.15,F+.40,.35,.13,.11,'#657775',E);
 box('t77-common-entry-step',X,.03,F+.55,2.85,.14,.54,'#6e7670',E);
 const C=group('t77-front-ridged-canopy',E);box('t77-silver-flat-canopy',X,2.80,F+.95,4.14,.24,1.88,'#969e97',C);for(let i=0;i<7;i++)box('t77-canopy-horizontal-rib',X,2.81+i*.030,F+1.92,4.15,.016,.045,'#c1c4bc',C);
 rod('t77-canopy-support-rod',[X+1.18,3.02,F+1.90],[X+2.12,4.43,F+.21],.035,'#b0b7b1',C);
 for(const [x,w] of [[.08,2.61],[4.18,3.70]]){box('t77-gray-granite-window-frame',x,.92,F+.29,w,1.72,.12,'#a4a69e',E);box('t77-large-tinted-ground-window',x,1.03,F+.39,w-.18,1.50,.06,'#51666a',E);box('t77-horizontal-window-divider',x,1.73,F+.435,w-.18,.075,.05,'#bdc3bd',E)}
 const q=new T.Mesh(new T.SphereGeometry(.15,20,12),mat('#d9ddd6'));q.position.set(1.98,2.57,F+.43);q.name='t77-globe-light';E.add(q);for(let i=0;i<4;i++)box('t77-globe-front-rib',1.98,2.47+i*.055,F+.55,.21,.01,.02,'#a3b1ad',E);
 const unknown=group('t77-unknown-hall-sign',E);unknown.userData={verified:false,reason:'2020/2022/2025 streetviews no visible church sign; no fabricated plaque'};
 // Shared garden and tile wall, separate side neighbor door number 1.
 const P=group('t77-garden-sidewalk');P.userData.isHall=false;
 box('t77-front-long-raised-plant-bed',2.02,.02,F+.68,7.72,.43,.72,'#8b8d80',P);
 box('t77-front-plant-bed-soil',2.02,.45,F+.68,7.48,.045,.52,'#575c4e',P);
 function bush(n,x,y,z,p){for(let i=0;i<7;i++){const q=new T.Mesh(new T.IcosahedronGeometry(.25,1),mat(i%2?'#688653':'#48774b'));q.position.set(x+Math.cos(i*2.1)*.23,y+i*.032,z+Math.sin(i*2.1)*.21);q.name=n;p.add(q)}}
 for(let i=0;i<11;i++)bush('t77-front-low-plant',-1.40+i*.69,.64,F+.68,P);
 box('t77-river-garden-path',-W/2-1.35,.01,0,2.50,.07,D,'#b8b8ac',P,true);box('t77-river-side-long-stone-planter',-W/2-2.2,.035,-.62,.46,.31,13.0,'#82877a',P);
 box('t77-front-left-tiled-planter-wall',-7.11,.05,F+1.0,3.18,.51,.37,white,P,true);
 for(let i=0;i<9;i++)box('t77-garden-fence-metal-bar',-8.56+i*.36,.58,F+1.0,.035,.78,.04,'#9ba79b',P);box('t77-garden-fence-top',-7.11,1.34,F+1.0,3.19,.05,.07,'#a2a79e',P);
 for(const x of [-8.72,-5.53])box('t77-cream-tile-fence-pier',x,0,F+1.0,.35,1.31,.39,white,P,true);
 for(let i=0;i<7;i++)bush('t77-side-garden-shrub',-W/2-2.0,.54,-8+i*2.8,P);
 words('t77-side-shared-address-3','3',tx-R-.045,1.18,tz-2.57,.30,.23,'#e3e3d4',P,-Math.PI/2);
 const N=group('t77-separate-neighbor-1');N.userData={isHall:false,garageVerified:false};
 if(context){box('t77-neighbor-low-white-tile-wall',9.7,0,.08,4.3,5.35,D-.1,white,N,true);box('t77-neighbor-ground-white-bars',9.7,1.1,F+.11,3.45,1.42,.15,cream,N);
 for(let i=0;i<17;i++)box('t77-neighbor-ground-vertical-bar',8.07+i*.20,1.13,F+.22,.038,1.35,.039,'#a49b80',N);
 box('t77-neighbor-blue-awning',9.7,2.64,F+.45,3.68,.11,.91,'#537c8b',N);
 box('t77-separate-1-metal-gate',-W/2-1.25,.05,-8.1,.11,2.44,3.3,'#818b8a',N);words('t77-separate-address-1','1',-W/2-1.33,1.58,-7.18,.27,.22,'#d5e1d3',N,-Math.PI/2);}
 return {s}
}
