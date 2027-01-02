import * as T from '../vendor/three/three.module.min.js';
// 2025-11大有路539及2024-08的537側角街景；官方B1地址。
export function taoyuanTwelve(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={streetDate:'2025-11',garageReferenceDate:'2024-08',sharedHost:true,meetingFloor:-1,documentedFloors:7,documentedBasements:2,roofScriptureVerified:false,garageVerified:true,garageOwnershipVerified:false,interiorLayoutVerified:false,dimensionsEstimated:true};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=15.6,D=15.4,F=D/2,H=22.28,pink='#b28c89',tile='#c6b3a1',cream='#cbbfb1',dark='#393b3b',glass='#677b7b',metal='#b4ac9a',red='#b9382c';
 const E=group('ty12-shared-host');E.userData={isHall:false,sharedHost:true,meetingFloor:-1};
 function tiles(n,x,y,z,w,h,d,c,p=E){const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#706564';g.fillRect(0,0,64,64);g.fillStyle=c;for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++)g.fillRect(xx*16+1,yy*16+1,14,14);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,w*1.22),Math.max(1,h*1.22));q.material=new T.MeshStandardMaterial({map:tx,roughness:.95});}return q;}

 // Deep arcade is open in front; all upper residential geometry is contextual.
 tiles('ty12-upper-host',0,3.5,0,W,H-3.5,D,tile,E);
 const wall=group('ty12-right-blank-tiled-wall',E);wall.position.x=W/2+.015;wall.rotation.y=Math.PI/2;
 tiles('ty12-right-tile-face',0,3.5,0,D,H-3.5,.032,'#b3a090',wall);
 // Visible right corner shows darker tile streaks, not an invented sign.
 tiles('ty12-right-corner-strip',W/2-.14,3.5,F+.045,.23,H-3.5,.12,'#a88c7c',E);
 tiles('ty12-lower-core',0,0,-2.05,W,3.5,D-4.1,tile,E);
 box('ty12-floor-slab',0,.0,0,W,.16,D,'#b9a89b',E);
 const A=group('ty12-recessed-arcade',E);A.userData={publicExterior:true,b1InteriorVerified:false};
 const az=F-2.7;
 box('ty12-arcade-dark-backing',3.9,.16,az,7.5,3.10,.13,'#51483e',A);
 for(let k=0;k<22;k++)box('ty12-pavement-joint',-7.6+k*.72,.161,F-1.5,.026,.012,3.9,'#9d8072',A);
 for(let k=0;k<8;k++)box('ty12-pavement-cross',0,.161,F-3.5+k*.54,W,.012,.026,'#9d8072',A);
 box('ty12-dark-fascia',0,2.87,F+.04,W,.66,.24,dark,E);for(let i=0;i<7;i++)box('ty12-fascia-line',0,2.9+i*.092,F+.17,W,.019,.02,'#63615b',E);
 const bakery=group('ty12-bakery',A);bakery.userData={isHall:false,publicBusiness:true};
 box('ty12-bakery-glass',-3.85,.28,az,6.4,2.50,.10,'#637773',bakery);for(let i=0;i<5;i++)box('ty12-bakery-frame',-7+i*1.58,.27,az+.07,.075,2.5,.08,metal,bakery);
 box('ty12-bakery-black-sign',-3.9,2.94,F+.22,7.3,.48,.065,'#383a39',bakery);words('ty12-bakery-label','白楊樹糕點小舖',-3.9,3.18,F+.27,6.7,.45,'#e9e4d5',bakery);
 function pillar(n,x){const g=group(n,A);box(n+'-white-face',x,.16,F-.035,.66,2.77,.68,'#d8d0c2',g);box(n+'-red-base',x,.16,F+.005,.67,.35,.70,red,g);return g}
 const lp=pillar('ty12-left-pillar',.15),rp=pillar('ty12-right-pillar',7.42);pillar('ty12-bakery-pillar',-7.42);
 const lg=group('ty12-left-pillar-script');lg.position.set(.51,0,F-.035);lg.rotation.y=Math.PI/2;words('ty12-left-scripture','神愛世人',0,1.70,.012,.56,2.03,'#b03329',lg,true);
 // Street-facing left sign is also visible in the 2025 oblique view.
 words('ty12-left-front-script','神愛世人',.15,1.70,F+.32,.56,2.03,'#b03329',lp,true);
 const rg=group('ty12-right-pillar-script');rg.position.set(7.065,0,F-.035);rg.rotation.y=-Math.PI/2;words('ty12-right-scripture','耶穌是主',0,1.70,.012,.56,2.03,'#b03329',rg,true);
 box('ty12-name-white-board',3.79,2.97,F+.225,6.05,.57,.085,'#ede7d9',A);words('ty12-hall-name','桃園市召會十二會所',4.02,3.25,F+.275,5.30,.52,'#ac3028',A);
 const badge=new T.Mesh(new T.RingGeometry(.17,.20,32),new T.MeshBasicMaterial({color:'#253b73',side:T.DoubleSide}));badge.name='ty12-blue-round-emblem';badge.position.set(1.03,3.25,F+.276);A.add(badge);
 const circle=new T.Mesh(new T.CircleGeometry(.12,24),new T.MeshBasicMaterial({color:'#315483'}));circle.position.copy(badge.position);circle.position.z+=.001;A.add(circle);
 const light=group('ty12-right-traffic-light',rp);box('ty12-signal-black-casing',7.42,1.87,F+.34,.34,.67,.14,'#343637',light);
 for(const [y,c] of [[2.31,'#863b32'],[2.02,'#59946e']]){const q=new T.Mesh(new T.CircleGeometry(.115,28),new T.MeshBasicMaterial({color:c}));q.position.set(7.42,y,F+.42);light.add(q)}
 // Recessed separate metal grille, shutter and signed garage. No private access plan.
 const gate=group('ty12-front-gate',A);gate.userData={publicExterior:true,b1RouteVerified:false};
 box('ty12-recessed-metal-grille',1.57,.19,az+.15,1.6,2.56,.08,'#777b72',gate);
 for(let j=0;j<9;j++)box('ty12-gate-vertical',.84+j*.18,.20,az+.21,.028,2.50,.035,'#a59e8b',gate);
 for(let j=0;j<12;j++)box('ty12-gate-horizontal',1.56,.23+j*.21,az+.23,1.54,.025,.035,'#a59e8b',gate);
 box('ty12-middle-shutter',3.62,.19,az+.16,2.22,2.58,.08,'#82766a',A);for(let j=0;j<25;j++)box('ty12-shutter-slat',3.62,.2+j*.10,az+.23,2.16,.022,.02,'#b0a298',A);
 const garage=group('ty12-garage',A);garage.userData={hallExclusive:false,signedGarage:true,interiorUnverified:true};
 box('ty12-garage-door',5.95,.19,az+.18,2.65,2.57,.12,'#9b9381',garage);for(const x of [4.64,7.25])box('ty12-garage-frame',x,.19,az+.26,.10,2.58,.11,'#615a4d',garage);
 box('ty12-garage-message-board',5.95,1.18,az+.26,2.34,.88,.05,'#c0b29a',garage);
 // Actual board has two rows; separately draw both.
 const msg=group('ty12-garage-message',garage);msg.userData.text='車庫前請勿停車';
 words('ty12-garage-message-top','車庫前',5.95,1.83,az+.30,1.73,.36,'#4d4032',msg);words('ty12-garage-message-bottom','請勿停車',5.95,1.38,az+.30,2.17,.36,'#4d4032',msg);
 // Rounded balcony/bay facades: paired curved sections, pink projecting boxes,
 // alternating enclosed windows and silver cages visible from the street.
 function curved(n,cx,y,col,p){const g=group(n,p);for(let j=0;j<9;j++){const t=(j-4)/4,x=cx+t*1.64,z=F+.25+.62*(1-t*t);const q=tiles(n+'-tiled-section',x,y,z,.45,.83,.40,col,g);q.rotation.y=t*.24}return g}
 function windowRun(n,cx,y,w,z,p,cage=false,roof=false){box(n+'-glazing',cx,y,z,w,1.12,.085,glass,p);for(let j=0;j<=Math.round(w/.48);j++){const x=cx-w/2+j*w/Math.round(w/.48);box(n+'-mullion',x,y,z+.07,.05,1.12,.065,metal,p)}box(n+'-top',cx,y+1.10,z+.09,w,.055,.10,metal,p);box(n+'-bottom',cx,y,z+.09,w,.055,.10,metal,p);if(cage){for(let j=0;j<Math.round(w/.17);j++)box(n+'-outer-grille',cx-w/2+j*.17,y,z+.27,.031,1.1,.06,metal,p);for(let j=0;j<4;j++)box(n+'-horizontal-grille',cx,y+j*.35,z+.29,w,.035,.06,metal,p);}if(roof){box(n+'-awning',cx,y+1.16,z+.26,w+.15,.075,.55,'#608375',p);}}
 for(let f=2;f<=7;f++){
  const y=3.57+(f-2)*3.06,g=group('ty12-floor-'+f,E);g.userData={isHall:false};
  tiles('ty12-pink-belt',0,y,F+.04,W,.24,.16,pink,g);
  const bay=curved('ty12-rounded-bay-'+f,2.05,y+.31,cream,g);curved('ty12-left-rounded-bay-'+f,-3.86,y+.31,cream,g);
  for(const [cx,idx] of [[-3.86,0],[2.05,1]]){for(let j=0;j<7;j++){const t=(j-3)/3,x=cx+t*1.46,z=F+.44+.56*(1-t*t);const q=box('ty12-curved-glass',x,y+1.12,z,.47,1.20,.09,glass,g);q.rotation.y=t*.28;box('ty12-curved-frame',x-.205,y+1.12,z+.06,.05,1.20,.06,metal,g)}if((f+idx)%3!==0){box('ty12-bay-silver-top',cx,y+2.30,F+.65,3.5,.10,1.1,metal,g);}}
  for(const cx of [-6.48,5.68]){tiles('ty12-pink-end-balcony',cx,y+.32,F+.29,2.08,.63,.68,pink,g);windowRun('ty12-end-window',cx,y+.96,1.90,F+.54,g,true,f<7);}
  if(f===4||f===6){windowRun('ty12-green-cage',2.05,y+1.10,3.3,F+1.05,g,true,true);}
  if(f===3||f===5){windowRun('ty12-left-projected-glazing',-3.85,y+1.08,3.25,F+.96,g,false,f===5);}
  if(f===4||f===7){box('ty12-deep-charcoal-awning',-3.86,y+2.4,F+.89,3.67,.12,1.35,'#57564c',g);for(const x of [-5.44,-2.3])rod('ty12-awning-brace',[x,y+2.39,F+1.43],[x,y+2.02,F+.19],.023,'#77766a',g);}
  if(f===3||f===5){const v=group('ty12-exterior-window-cage',g);windowRun('ty12-curved-right-cage',2.05,y+1.1,3.19,F+1.01,v,true,f===5);}

 }
 const roof=group('ty12-roof-no-verified-sign',E);box('ty12-pink-roof-line',0,H-.11,0,W+.28,.27,D+.18,pink,roof);roof.userData.roofScriptureVerified=false;
 const alley=group('ty12-side-alley',E);alley.userData={isHall:false};box('ty12-narrow-side-passage',W/2+.71,-.05,0,1.42,.06,D,'#9b9486',alley);
 box('ty12-red-paved-sidewalk',0,-.045,F+1.05,W+2.0,.07,2.15,'#a25b51',E);
 const N=group('ty12-neighbors');N.userData={isHall:false,contextOnly:true};
 if(context){box('ty12-right-541-unrelated',W/2+6.2,0,0,9.6,28.8,D,'#a98f86',N);box('ty12-right-541-red-fascia',W/2+6.2,2.85,F+.1,9.6,.85,.24,'#a63432',N);box('ty12-left-taller-neighbor',-W/2-6.2,0,-.5,11.8,32,D,'#b9aa92',N);}
 return {s}
}
