import * as T from '../vendor/three/three.module.min.js'
// Address 43, podium edge below the International Village residential tower; host context is not church occupancy.
export function tanzi(context=false){
 const s=new T.Group(),mm=new Map(),stone='#a89d98',pink='#c3a198',band='#a8aeb4',dark='#585d5b',glass='#7d9da0',turq='#7fb6b7',metal='#b5b7ab',green='#6c987d',red='#b47b73',gold='#c3a36c',cream='#dbd0bd';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}));return mm.get(c)}
 let tx={};if(typeof document!=='undefined')for(const [key,base,colors,N] of [[stone,'#807774',['#aca19b','#b3a7a0','#a39891','#9b918e'],4],[pink,'#9d8985',['#c6aaa1','#bc9b94','#c9aaa0','#b99b90'],16]]){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,128,128);const k=128/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){g.fillStyle=colors[(i*3+j*5)%colors.length];g.fillRect(j*k+1,i*k+1,k-1,k-1)}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;tx[key]=t}
 function material(c,w,h){if(!tx[c])return mat(c);const t=tx[c].clone();t.repeat.set(Math.max(1,w/(c===stone?2.15:1.2)),Math.max(1,h/(c===stone?2.15:1.2)));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.84})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*230);cv.height=Math.ceil(h*230);const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 function ring(n,x,y,z,r,c,p=s,rot=0){const o=new T.Mesh(new T.TorusGeometry(r,.019,8,40),mat(c));o.position.set(x,y,z);o.rotation.y=rot;o.name=n;p.add(o)}
 // Doorpoint = origin near southern frontage. Tower north and east relative to church entrance.
 const F=.0;
 // Podium has several independent doors. Only #43 storefront and identifiable church signs count as church.
 const A=new T.Group();A.name='tz-hall-43';s.add(A);
 box('tz-podium-43-wall',0,0,-4.9,5.5,9.85,9.8,stone,A);
 box('tz-right-brown-plinth',2.55,0,.04,.39,3.13,.20,'#827875',A);
 const E=new T.Group();E.name='tz-three-panel-entry';A.add(E);
 box('tz-turquoise-shutter',-.10,.08,.13,4.64,2.77,.12,turq,E);
 for(let i=0;i<29;i++)box('tz-turquoise-shutter-slat',-.10,.13+i*.094,.207,4.58,.024,.027,'#639da1',E);
 for(let i=0;i<3;i++){const x=-1.63+i*1.53;const pane=box('tz-glass-door-panel',x,.10,.25,1.49,2.72,.05,glass,E);pane.material=new T.MeshStandardMaterial({color:'#88b3b2',transparent:true,opacity:.37,roughness:.18,depthWrite:false});for(const b of [-.745,.745])box('tz-aluminium-door-vertical',x+b,.09,.30,.055,2.76,.075,metal,E);for(const y of [.09,1.00,2.77])box('tz-aluminium-door-horizontal',x,y,.30,1.49,.045,.075,metal,E);box('tz-green-door-stripe',x,1.00,.35,1.45,.09,.016,'#5eac98',E)}
 ring('tz-blue-circle',-.10,1.65,.35,.45,'#396e9e',E);ring('tz-blue-inner-circle',-.10,1.65,.355,.36,'#5b87ad',E);box('tz-door-small-poster',1.54,1.53,.34,.42,.61,.014,'#c998aa',E);
 box('tz-address-plaque',2.50,2.64,.18,.27,.15,.027,'#d5d4c7',A);lettering('tz-address-label','43',2.50,2.715,.20,.22,.11,'#53636f',A);
 // Faded 2025 red horizontal name board; 2018 and 2022 images establish wording.
 box('tz-horizontal-cream-board',0,2.87,.20,4.91,.79,.17,'#d2c0b7',A);box('tz-horizontal-red-end',2.11,2.90,.31,.65,.73,.08,'#bd928b',A);
 lettering('tz-horizontal-name','台中市召會',-.28,3.28,.30,4.14,.57,red,A);
 lettering('tz-horizontal-hall','潭子會所',2.11,3.27,.365,.51,.65,'#eee3d9',A,0,true);
 // Two visible upper grille bands and gold verse. Association with upper residences or rooms is not asserted.
 function grille(n,x,y,z,w,h,p){const G=new T.Group();G.name=n;p.add(G);box('tz-window-recess',x,y,z,w,h,.08,dark,G);box('tz-window-green-cap',x,y+h+.05,z+.25,w+.26,.075,.56,green,G);for(let i=0;i<=8;i++){const xx=x-w/2+i*w/8;rod('tz-grille-vertical',[xx,y,z+.23],[xx,y+h,z+.23],.022,metal,G)}for(let i=0;i<=6;i++){const yy=y+.12+i*(h-.24)/6;rod('tz-grille-horizontal',[x-w/2,yy,z+.23],[x+w/2,yy,z+.23],.019,metal,G)}for(let i=0;i<7;i++)for(let j=0;j<3;j++){const xx=x-w/2+.16+i*(w-.32)/6,yy=y+.29+j*(h-.52)/2;for(const dx of [-.065,.065])rod('tz-interlocking-grille',[xx+dx,yy-.13,z+.25],[xx+dx,yy+.13,z+.25],.017,metal,G)}return G}
 grille('tz-geometric-window-grille',-.18,4.06,.115,3.13,1.30,A);
 grille('tz-upper-geometric-window-grille',-.18,7.30,.115,4.34,1.20,A);
 box('tz-43-podium-band',0,5.55,.15,5.52,.28,.35,stone,A);box('tz-43-projecting-underside',0,5.52,.20,5.53,.19,.46,'#bfc6b4',A);
 lettering('tz-verse-shadow','神愛世人',-.02,6.25,.27,4.64,.83,'#826a4d',A);lettering('tz-gold-verse','神愛世人',-.02,6.30,.31,4.64,.83,gold,A);
 const P=new T.Group();P.name='tz-right-projecting-sign';P.position.set(2.56,0,.94);A.add(P);
 box('tz-sign-white-edge',0,5.72,0,.22,4.02,1.14,'#e2dbce',P);
 // North face seen clearly from 43; south reverse is not verified, leave unlettered.
 box('tz-sign-cream-face',-.127,5.77,0,.035,3.93,1.04,'#e2d6be',P);
 box('tz-sign-red-header',-.151,8.99,0,.032,.69,1.04,'#a94f48',P);box('tz-sign-red-footer',-.151,5.77,0,.032,.43,1.04,'#a94f48',P);
 lettering('tz-projecting-title','台中市召會',-.18,7.62,0,.90,2.72,'#a84c44',P,-Math.PI/2,true);lettering('tz-projecting-hall','潭子會所',-.18,5.98,0,.92,.31,'#f1dfd1',P,-Math.PI/2);
 ring('tz-round-red-header-emblem',-.19,9.34,0,.26,'#e9d2b9',P,-Math.PI/2);
 for(const y of [5.86,9.42]){rod('tz-sign-metal-bracket',[2.56,y,.13],[2.56,y,.86],.037,dark,A);rod('tz-sign-brace',[2.56,y-.19,.13],[2.56,y,.86],.030,dark,A)}
 // Gray tiled apron and brown brick sidewalk. The neighboring side passage is separately shown only in context.
 box('tz-entry-apron',0,-.055,.75,5.66,.08,1.54,'#b8bab4',A);
 for(let i=0;i<12;i++)for(let j=0;j<4;j++)box('tz-forecourt-grid',-2.58+i*.46,.025,.1+j*.36,.445,.015,.345,'#b0b5ae',A);
 box('tz-brick-sidewalk',0,-.11,2.05,5.75,.1,1.22,'#a89481',A);
 for(let i=0;i<19;i++)for(let j=0;j<4;j++)box('tz-brick-tile',-2.73+i*.30,-.006,1.54+j*.28,.284,.018,.266,['#b09a86','#9e8374','#c9b395'][(i+j*3)%3],A);
 // International Village residential tower is context, not part of known church premises.
 const H=new T.Group();H.name='tz-host-residential-context';H.userData.isHall=false;H.userData.note='國際村住宅大樓外觀概略；會所使用樓層未核';s.add(H);
 // Broad 3-level podium immediately north, other entrances separate.
 box('tz-host-podium-left',-13.15,0,-7.3,20.8,9.85,14.6,stone,H);
 box('tz-podium-level-2-band',-13.10,5.52,.05,20.85,.24,.38,'#a7afa1',H);
 for(const x of [-20,-12.8,-6.7]){box('tz-other-unit-dark-opening',x,3.82,.10,5.10,1.36,.12,dark,H);for(let i=0;i<4;i++)box('tz-other-unit-window-frame',x-2.43+i*1.61,3.83,.19,.05,1.35,.06,metal,H)}
 for(const [x,w] of [[-20.0,5.6],[-13.3,6.0],[-6.7,5.8]]){box('tz-podium-recessed-balcony',x,6.38,.08,w,1.35,.14,dark,H);box('tz-podium-parapet',x,5.86,.21,w+.18,.58,.26,stone,H)}
 box('tz-podium-roof-dark-band',-10.6,9.47,.11,26.5,.52,.29,'#736768',H);
 // Distinct circular architectural louvre on podium, not the church emblem.
 const vent=new T.Mesh(new T.CircleGeometry(1.19,40),mat('#7e9298'));vent.position.set(-9.90,8.45,.22);vent.name='tz-host-round-louvre';H.add(vent);ring('tz-louvre-frame',-9.90,8.45,.26,1.19,'#927c78',H);for(let j=0;j<7;j++){let yy=-.78+j*.24;let half=Math.sqrt(1.10*1.10-yy*yy);rod('tz-louvre-rib',[-9.90-half,8.45+yy,.275],[-9.90+half,8.45+yy,.275],.035,metal,H)}
 // Approximate the west host tower's 16 total levels using public community data and actual visible form.
 const tower= new T.Group();tower.name='tz-host-16-level-tower';tower.userData.isHall=false;H.add(tower);
 const x0=-10.1, z0=-8.4, start=9.96, step=3.03;
 box('tz-host-tower-volume',x0,start,z0,21.7,13*step,16.1,pink,tower);
 for(let j=0;j<13;j++){const y=start+j*step;const L=new T.Group();L.name='tz-host-residential-level';L.userData.level=j+4;L.userData.isHall=false;tower.add(L);
  box('tz-tower-blue-grey-band',x0,y+.04,-.27,21.8,.32,.21,band,L);
  for(let k=0;k<6;k++){const x=-19.10+k*3.6,w=3.18;box('tz-host-window',x,y+.71,-.19,w,1.71,.14,'#53656b',L);for(let q=0;q<3;q++)box('tz-host-window-mullion',x-w/2+q*w/2,y+.72,-.09,.065,1.69,.06,metal,L);if((j+k)%3!==1){box('tz-host-cage-bottom',x,y+.61,.17,w+.10,.13,.59,metal,L);for(let q=0;q<=8;q++)box('tz-host-simple-cage-bar',x-w/2+q*w/8,y+.75,.44,.028,1.57,.045,metal,L);box('tz-host-cage-top',x,y+2.31,.17,w+.10,.08,.59,(j+k)%4===0?green:metal,L)}}
  // Distinct rounded/slanted corner bay on the southern edge.
  box('tz-corner-bay-glazing',.80,y+.76,-.44,1.51,1.68,.22,'#627b81',L,.39);box('tz-corner-bay-pale-frame',.80,y+.48,-.41,1.62,.19,.40,band,L,.39);
  for(let k=0;k<4;k++){const z=-2.1-k*3.58;box('tz-host-side-window',.80,y+.75,z,.12,1.65,2.5,'#617277',L)}
 }
 box('tz-roof-parapet',x0,start+13*step,z0,21.95,.71,16.35,'#b8aca3',tower);
 // Rear volume approximated from satellite; no architectural detail asserted.
 box('tz-host-back-context',-11.2,0,-16.7,21.5,9.95,8.0,'#aaa5a0',H);
 if(context){const C=new T.Group();C.name='tz-neighbor-shop-context';C.userData.isHall=false;s.add(C);
  box('tz-other-shop-closed-shutter',-6.02,.07,.15,5.66,2.83,.17,'#8b908d',C);
  for(let i=0;i<25;i++)box('tz-other-shutter-line',-6.02,.10+i*.109,.255,5.56,.025,.033,'#697170',C);
  box('tz-other-shop-glass-doors',-12.32,.10,.19,6.20,2.76,.14,'#68736f',C);for(let i=0;i<5;i++)box('tz-other-shop-frames',-15.24+i*1.47,.12,.28,.071,2.72,.065,metal,C);
  // Adjacent green cloth awning and separate white business billboard: no business text attributed to church.
  const roof=box('tz-other-green-awning',-9.24,3.0,1.17,11.70,.13,2.05,green,C);roof.rotation.x=.04;
  for(const x of [-14.90,-3.48])box('tz-other-awning-post',x,0,2.12,.078,3.04,.078,metal,C);
  box('tz-other-white-company-board',-2.72,5.72,.96,.19,3.96,1.00,'#e1e2dd',C);
  // Southeast passage green barrel canopy belongs to neighboring area, not confirmed hall.
  box('tz-other-southern-neighbor',6.35,0,-5.8,6.76,12.4,11.2,'#c5c3ba',C);box('tz-other-green-passage-canopy',4.77,2.43,-2.85,3.16,.17,5.75,'#769f89',C);
  box('tz-street',-8,-.24,5.25,32,.10,5.9,'#787b7b',C)}
 return {s,mats:[...mm.values()]}
}
