import * as T from '../vendor/three/three.module.min.js';
// 2022-03入口／雙面招牌近照、2025-01側面街景、2026-01正面照片。
export function taipeiEightyfour(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={sharedHost:true,hallFloor:-1,entranceVerified:true,visibleEntryStairVerified:true,interiorLayoutVerified:false,roofScriptureVerified:false,footprintSurveyed:false,streetDate:'2025-01',visitorPhotoDate:'2026-01'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=3.80,D=4.9,F=D/2,H=4.18,silver='#c1c7c7',cream='#c4c1b5',pale='#e4e3da',wood='#87532e',red='#c9242b',edge='#8e9a9b';
 const E=group('t84-entrance-pavilion');E.userData={isHall:true,unitBoundaryVerified:false};
 // Primary verified entrance pavilion: cream horizontal stripe siding, glass facia, side windows.
 box('t84-side-cream-striped-wall',W/2-.09,0,0,.18,H-.9,D,cream,E);box('t84-left-closed-wall',-W/2+.09,0,0,.18,H-.9,D,cream,E);box('t84-roof-capping',0,H-.86,0,W,.17,D,cream,E);box('t84-back-context-wall',0,0,-F+.08,W,.16,.16,cream,E);
 for(let i=0;i<25;i++)box('t84-right-siding-horizontal-course',W/2+.008,.13+i*.126,0,.017,.017,D,'#aaa99e',E);
 for(const [z,y] of [[.6,.78],[-.79,.78]]){box('t84-right-side-window',W/2+.013,y,z,.045,1.42,.90,'#829e94',E);for(const zz of [z-.45,z+.45])box('t84-right-window-jamb',W/2+.04,y,zz,.065,1.46,.063,'#d8dcd5',E);for(const yy of [y,y+1.42])box('t84-right-window-head',W/2+.04,yy,z,.065,.07,.93,'#d8dcd5',E);}
 // Silver panel pillars and glass entry; preserve publicly visible wood wall only, not an interior plan.
 for(const x of [-1.66,1.66]){box('t84-silver-panel-pillar',x,0,F-.07,.43,3.20,.43,silver,E);for(const y of [.94,2.08])box('t84-panel-joint',x,y,F+.15,.43,.018,.02,'#858f8f',E)}
 box('t84-front-metal-lintel',0,2.92,F+.14,3.04,.27,.24,'#899391',E);box('t84-cream-entry-sill',0,-.06,F+.17,3.52,.16,1.01,'#dedacb',E);box('t84-front-single-step',0,-.20,F+.53,3.63,.15,.47,'#bdb9ac',E);box('t84-dark-mat',0,.103,F+.26,2.30,.025,.52,'#323b3a',E);
 const glassMat=new T.MeshStandardMaterial({color:'#b5d9d0',transparent:true,opacity:.25,roughness:.12,metalness:.06,depthWrite:false,side:T.DoubleSide});
 function glass(n,x,y,z,w,h,p){const q=box(n,x,y,z,w,h,.055,'#b8d7cf',p);q.material=glassMat;return q}
 const doors=group('t84-clear-glass-entry',E);
 for(const x of [-.74,.74]){glass('t84-clear-glass-door-panel',x,.11,F+.085,1.41,2.44,doors);box('t84-silver-door-base',x,.10,F+.13,1.43,.10,.13,edge,doors);for(const dx of [-.72,.72])box('t84-door-vertical-frame',x+dx,.12,F+.13,.055,2.42,.085,edge,doors);}
 glass('t84-glass-transom',0,2.58,F+.07,2.94,.34,doors);box('t84-transom-frame',0,2.53,F+.14,3.04,.075,.095,edge,doors);for(const x of [-.16,.16])rod('t84-door-long-pull',[x,.75,F+.23],[x,1.98,F+.23],.042,'#d3d6d5',doors);
 // Door photograph shows a frosted circular emblem; model a neutral concentric ring, not an exact borrowed logo.
 const ring=new T.Mesh(new T.RingGeometry(.29,.31,48),new T.MeshBasicMaterial({color:'#d8e2d8',transparent:true,opacity:.60,side:T.DoubleSide}));ring.name='t84-frosted-round-emblem';ring.position.set(.72,1.37,F+.13);doors.add(ring);
 const ring2=new T.Mesh(new T.RingGeometry(.24,.249,48),new T.MeshBasicMaterial({color:'#e5e8df',transparent:true,opacity:.55,side:T.DoubleSide}));ring2.position.copy(ring.position);ring2.position.z+=.005;doors.add(ring2);
 box('t84-entry-keypad',-1.66,1.16,F+.19,.16,.24,.065,'#615a4f',E);for(let i=0;i<5;i++)box('t84-keypad-row',-1.66,1.19+i*.036,F+.233,.12,.015,.015,'#a9a093',E);
 box('t84-address-silver-plate',1.66,1.43,F+.19,.33,.40,.07,'#d5d6d0',E);words('t84-address-street','莊敬路289巷',1.66,1.71,F+.233,.29,.12,'#252a27',E);words('t84-address-16b','16B',1.66,1.53,F+.236,.27,.15,'#303735',E,false,'"Arial",sans-serif');
 // Visible stair segment and right stainless rail as witnessed through front door; no hidden rooms or routes.
 const I=group('t84-entry-stair-visible',E);I.userData={visibleFromDoor:true,fullB1LayoutVerified:false};
 box('t84-entry-floor',0,-.04,F-.30,3.0,.10,1.28,pale,I);
 for(let i=0;i<5;i++){box('t84-visible-descending-tread',0,-.01-i*.18,F-.89-i*.25,2.72,.14,.28,pale,I);box('t84-stair-tread-edge',0,.12-i*.18,F-.76-i*.25,2.72,.026,.035,'#a6a89d',I)}box('t84-wood-wall-visible',0,-.65,-.86,2.78,2.85,.08,wood,I);for(let i=0;i<8;i++)box('t84-wood-wall-horizontal-joint',0,-.62+i*.32,-.81,2.76,.015,.014,'#916139',I);
 words('t84-wood-wall-scripture','召會是活神的家',.70,.86,-.795,.43,2.15,'#d6bc75',I,true);
 rod('t84-visible-right-hand-rail',[1.29,.94,F-.41],[1.29,.18,F-1.90],.039,'#a2aaa5',I);
 for(const z of [F-.44,F-1.16,F-1.83])rod('t84-stair-rail-post',[1.29,.25-(F-.44-z)*.48,z],[1.29,.91-(F-.44-z)*.48,z],.028,'#909b94',I);
 // Front white and side red sign meeting at right corner. Side scripture existed in 2025 streetview; exact bilingual text photographed 2022 and 2026.
 const S=group('t84-corner-sign');S.userData={frontVerified:true,sideVerified:true};
 box('t84-white-front-lightbox',0,3.20,F+.10,W+.17,.98,.32,'#f2f0e9',S);box('t84-red-side-lightbox',W/2+.08,3.20,.0,.32,.98,D+.18,red,S);box('t84-front-red-lower-rule',0,3.25,F+.28,W+.04,.055,.025,red,S);
 words('t84-front-name','台北市召會',0,3.82,F+.28,3.61,.51,'#c03239',S,false);
 words('t84-front-english','The Church in Taipei Hall 84',0,3.41,F+.285,3.71,.30,'#b52e37',S,false,'"Times New Roman",serif');
 const side=words('t84-side-scripture','神愛世人',W/2+.253,3.70,0,4.63,.80,'#f2eee1',S,false);side.rotation.y=Math.PI/2;
 // Pale aqua canopy projecting from front, supported on metal triangular brackets.
 const C=group('t84-glass-canopy',E);for(let i=0;i<5;i++){const x=-1.6+i*.80;const a=box('t84-canopy-glass-panel',x,3.06,F+.72,.79,.061,1.50,'#bdd7d8',C);a.rotation.x=.11;const b=box('t84-canopy-metal-rail',x-.37,3.08,F+.72,.049,.095,1.50,'#8f9a99',C);b.rotation.x=.11;}
 for(const x of [-1.5,-.5,.5,1.5]){rod('t84-canopy-triangular-brace',[x,2.82,F+.05],[x,3.04,F+1.39],.046,'#747e7d',C);rod('t84-canopy-front-support',[x,3.08,F+.05],[x,3.06,F+1.39],.04,'#8b9694',C)}
 rod('t84-left-entry-handrail',[-1.61,.21,F+.78],[-1.61,.94,F+.78],.036,'#a1aaa7',E);rod('t84-left-entry-handrail',[-1.61,.94,F+.78],[-1.61,.94,F+.20],.035,'#a1aaa7',E);
 // Context only: residential upper facade with tan small tiles and rounded cage balcony to left;
 // separate white shared west host and common door; exact connection and back geometry unknown.
 const K=group('t84-shared-host');K.userData={isHall:false,approximateContext:true,hostFootprintVerified:false};const A=group('t84-west-common-door',K);A.userData.isHallAccessVerified=false;
 if(context){
 const Tn=group('t84-tan-neighbor-upper',K);box('t84-tan-neighbor-context',-3.54,0,-1.96,3.15,10.8,5.5,'#b8a58f',Tn);
 for(let j=0;j<3;j++){const y=3.1+j*2.54;const rounded=new T.Mesh(new T.CylinderGeometry(1.17,1.17,.55,24,1,false,-Math.PI/2,Math.PI),mat('#c3b29c'));rounded.position.set(-3.6,y+.28,F-.18);Tn.add(rounded);
 box('t84-tan-neighbor-window',-3.6,y+.57,F-.21,2.1,1.49,.13,'#696f68',Tn);for(let i=0;i<13;i++)box('t84-neighbor-rounded-bay-cage',-4.65+i*.175,y+.58,F+.24,.04,1.48,.06,'#827f70',Tn);for(let i=0;i<5;i++)box('t84-neighbor-bay-crossbars',-3.6,y+.59+i*.35,F+.25,2.14,.05,.055,'#827f70',Tn)}
 box('t84-left-adjacent-storefront',-3.6,.15,F-.08,2.8,2.52,.18,'#a5ada7',Tn);box('t84-left-shop-gray-awning',-3.6,2.59,F+.21,3.10,.35,.68,'#8e9997',Tn);
 const Wn=group('t84-white-host-context',K);box('t84-white-tile-context',3.83,0,-3.0,3.25,12.4,6.8,'#c8c7b9',Wn);for(let j=0;j<4;j++){const y=3+j*2.55;box('t84-white-host-balcony',3.8,y,-.08,2.68,.54,.85,'#d1d0c6',Wn);box('t84-white-host-window',3.8,y+.55,-.33,2.1,1.45,.12,'#556965',Wn);}
 box('t84-neighbor-brown-awning',3.8,2.25,-1.9,3.0,.12,1.4,'#9e6853',Wn);Wn.position.set(1.0,0,-2.0);
 const P=group('t84-west-address-context',A);P.position.set(.0,0,-6.55);P.rotation.y=Math.PI;
 box('t84-west-context-white-wall',0,0,0,5.0,3.0,.24,'#c6c5b9',P);box('t84-west-common-beige-grille-door',0,.06,.17,1.15,2.53,.10,'#aaa99e',P);for(let i=0;i<8;i++)box('t84-west-door-metal-grille',-.5+i*.14,.18,.24,.028,2.20,.033,'#676d63',P);box('t84-west-common-barrel-awning',0,2.79,.49,2.25,.15,1.1,'#8f9281',P);for(let i=0;i<5;i++)box('t84-west-common-mailbox',-1.18,.14+i*.36,.17,.53,.30,.13,'#9d9d8a',P);
 }
 box('t84-public-entrance-paving',0,-.21,F+1.37,7.4,.10,2.25,'#a9a99e',E);
 box('t84-side-foundation',W/2-.09,-.86,0,.18,.86,D,cream,E);box('t84-left-foundation',-W/2+.09,-.86,0,.18,.86,D,cream,E);box('t84-sidewalk-right',W/2+1.0,-.22,0,2.2,.10,D+2.4,'#a9a99e',E);box('t84-sidewalk-left',-W/2-.72,-.22,0,1.6,.10,D+2.4,'#a9a99e',E);
 return {s}
}
