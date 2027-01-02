import * as T from '../vendor/three/three.module.min.js';
// 2025-03 街景與2020業主／訪客照片，2022-10及2020-10歷史投射牌。
export function taipeiSeventynine(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={sharedHost:true,hallFloor:-1,streetLevelEntranceVerified:true,exactB1InteriorVerified:false,roofScriptureVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2025-03',historicSignDate:'2022-10',hostName:'倚翠大樓'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.92/(vertical?1:t.length),cv.height*.88/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=9.25,D=13.4,F=D/2,H=23.4,tile='#b7b6aa',cream='#d3ccba',blue='#327ca8',glass='#4b656a',steel='#708081',rust='#786753',white='#e3e4da',dark='#444d49';
 const K=group('t79-shared-host');K.userData.isHall=false;
 const shell=box('t79-white-gray-tile-host',0,0,0,W,H,D,tile,K);
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#b7b7af';g.fillRect(0,0,64,64);g.fillStyle='#c4c2b6';g.fillRect(2,2,61,61);g.fillStyle='#bdbcb2';g.fillRect(5,5,58,58);const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(85,175);tx.colorSpace=T.SRGBColorSpace;shell.material=new T.MeshStandardMaterial({map:tx,roughness:.90});}
 for(let j=0;j<7;j++){let y=3.05+j*2.91;box('t79-white-facade-floor-band',0,y,F+.10,W,.24,.35,cream,K)}
 for(const x of [-4.50,-.35,4.45])box('t79-facade-concrete-vertical-rib',x,3.0,F+.19,.24,H-3,.39,'#9c9a90',K);
 // Individual grilles follow observed colour and elevation rather than uniform apartment facade.
 function window(n,x,y,z,w,h,frame,cage,depth=.15,p=K){
  box(n+'-recess',x,y,z,w,h,.12,'#505c59',p);
  for(let i=0;i<4;i++){let xx=x-w/2+(i+.5)*w/4;box(n+'-glass',xx,y+.08,z+.081,w/4-.10,h-.16,.025,glass,p);box(n+'-sash',xx-w/8+.02,y,z+.126,.051,h,.04,frame,p)}
  box(n+'-sill',x,y-.10,z+depth/2,w+.12,.10,depth+.15,frame,p);
  if(cage){for(let i=0;i<=12;i++)box(n+'-cage-upright',x-w/2+i*w/12,y,z+depth,.032,h,.038,cage,p);for(let i=0;i<=6;i++)box(n+'-cage-crossbar',x,y+i*h/6,z+depth,w,.040,.036,cage,p);
   for(const xx of [x-w/2,x+w/2]){rod(n+'-diagonal-support',[xx,y-.53,z],[xx,y,z+depth],.033,cage,p);box(n+'-cage-side',xx,y,z+depth/2,.035,h,depth,cage,p)}
   box(n+'-roof',x,y+h,z+depth/2,w+.15,.08,depth+.2,cage,p);
  }
 }
 function balcony(n,x,y,p=K){box(n+'-slab',x,y-.13,F+.39,4.08,.15,1.05,cream,p);window(n,x,y+.30,F+.09,3.78,1.72,white,null,.04,p);
  for(let i=0;i<17;i++)box(n+'-white-vertical-rail',x-1.92+i*.24,y,F+.92,.04,.85,.06,white,p);box(n+'-top-rail',x,y+.83,F+.95,4.05,.065,.08,white,p)}
 // Seven above-grade bands (B1 at local road elevation); 7F host reported, geometry approximate.
 const X=[-2.35,2.10];for(const x of X){let y=3.03;box('t79-brown-screen-wall',x,y,F+.11,3.86,2.40,.12,'#625b50',K);for(let i=0;i<6;i++)box('t79-screen-bluegray-upright',x-1.82+i*.73,y,F+.26,.09,2.40,.12,'#84949a',K);for(let i=0;i<12;i++)box('t79-brown-horizontal-slats',x,y+.08+i*.195,F+.19,3.84,.075,.1,'#655246',K)}
 for(let row=0;row<6;row++){
  let y=6.10+row*2.81;
  if(row===0){window('t79-low-left-brown-cage',-2.35,y,F+.12,3.48,1.85,'#a0a19b','#81776a',.65);window('t79-low-right-green-cage',2.1,y,F+.12,3.7,1.85,'#9d9c8d','#63836f',.46)}
  else if(row===1){window('t79-dark-mesh',-2.35,y,F+.12,3.55,1.95,'#a9a8a0','#897b62',.73);window('t79-black-mesh',2.1,y,F+.12,3.70,1.95,'#757b75','#474c47',.72)}
  else if(row===4){window('t79-top-white-cage',-2.35,y,F+.12,3.65,1.80,white,'#cfccbb',.60);balcony('t79-right-open-balcony',2.1,y)}
  else {balcony('t79-left-open-balcony',-2.35,y);balcony('t79-right-open-balcony',2.1,y)}
 }
 box('t79-shared-roof-parapet',0,H-.14,F+.14,W,.33,.26,'#aaa89f',K);
 box('t79-right-blue-tile-divider',4.67,0,F+.12,.28,H,.35,'#7d9ba2',K);
 // B1 street entry: tall cream frame glass doors, gray aggregate pier, right house number/mailbox.
 const E=group('t79-b1-street-entry');E.userData={isHall:true,streetLevel:true};
 box('t79-gray-aggregate-left-pier',-.63,.0,F+.15,.40,2.63,.55,'#aeaca1',E);
 box('t79-gray-aggregate-right-pier',4.17,.0,F+.15,.65,2.78,.56,'#aeac9d',E);
 box('t79-glass-door',1.72,.09,F+.20,4.02,2.36,.15,'#425954',E);
 for(const dx of [-1.94,-1.14,0,1.15,1.94])box('t79-door-white-frame',1.72+dx,.11,F+.32,.095,2.33,.12,white,E);
 for(const y of [.10,2.38])box('t79-door-horizontal-white-frame',1.72,y,F+.32,4.08,.10,.12,white,E);
 for(const x of [1.58,1.86])rod('t79-door-handle',[x,1.04,F+.43],[x,1.48,F+.43],.032,'#bac0bb',E);
 box('t79-door-left-transom',1.72,2.45,F+.16,3.98,.21,.10,'#a8b6ae',E);box('t79-gray-sloped-apron',1.25,-.09,F+.81,5.52,.14,1.33,'#96948e',E);box('t79-drain-grating',1.68,.006,F+.56,4.05,.026,.13,'#4c5556',E);
 box('t79-address-green-board',4.20,1.77,F+.47,.36,.14,.035,'#8aa880',E);words('t79-address-28','28',4.20,1.84,F+.501,.28,.10,'#384c37',E);
 box('t79-right-mailbox',4.18,1.13,F+.49,.50,.35,.17,'#4e5a62',E);box('t79-mail-slot',4.18,1.37,F+.58,.35,.032,.03,'#252d32',E);
 function lantern(n,x){const p=group(n,E);box('t79-lantern-body',x,2.07,F+.47,.16,.28,.18,'#514b41',p);box('t79-lantern-glass',x,2.13,F+.58,.11,.15,.025,'#e2d9af',p);box('t79-lantern-cap',x,2.34,F+.49,.23,.07,.23,'#45423c',p);rod('t79-lantern-mount',[x,2.05,F+.50],[x,1.92,F+.35],.025,'#41403a',p)}
 lantern('t79-right-lantern',4.10);lantern('t79-left-lantern',-.63);
 const A=group('t79-left-ac',E);for(const [x,y,w,h] of [[-3.0,.1,1.48,1.22],[-1.74,.1,.86,1.14],[-1.74,1.37,.84,.69],[-3.0,1.47,.9,.69]]){box('t79-white-ac-unit',x,y,F+.43,w,h,.48,'#ddddce',A);box('t79-ac-dark-fan',x,y+.16,F+.70,w*.73,h*.60,.045,'#65706d',A);for(let i=0;i<8;i++)box('t79-grille-line',x,y+.18+i*h*.065,F+.74,w*.72,.023,.027,'#bbbfb5',A)}
 // Full-width lightbox: left azure, right white; oblique blue/white transition, calligraphy matches source characters.
 const S=group('t79-blue-white-lightbox',E);box('t79-sign-frame',.32,2.65,F+.38,8.0,.57,.22,'#737975',S);
 const shape=new T.Shape();shape.moveTo(-3.92,-.25);shape.lineTo(.20,-.25);shape.lineTo(.64,.25);shape.lineTo(-3.92,.25);shape.closePath();const sp=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:'#268cca'}));sp.position.set(.32,2.935,F+.503);S.add(sp);
 const ws=new T.Shape();ws.moveTo(.20,-.25);ws.lineTo(3.92,-.25);ws.lineTo(3.92,.25);ws.lineTo(.64,.25);ws.closePath();const wp=new T.Mesh(new T.ShapeGeometry(ws),new T.MeshBasicMaterial({color:'#eeeeea'}));wp.name='t79-white-panel';wp.position.set(.32,2.935,F+.508);S.add(wp);
 const badge=new T.Group();badge.name='t79-pale-round-emblem';badge.position.set(-3.25,2.94,F+.54);for(let i=0;i<32;i++){const a=i*Math.PI/16;const r=.15;rod('t79-emblem-radial',[-3.25+r*.40*Math.cos(a),2.94+r*.40*Math.sin(a),F+.54],[-3.25+r*Math.cos(a),2.94+r*Math.sin(a),F+.54],.006,'#d3e8ed',S)}S.add(badge);
 words('t79-blue-scripture','神愛世人',-1.44,2.94,F+.545,2.77,.40,'#e4eedc',S,false);
 words('t79-white-name','臺北市召會第79會所',2.33,2.94,F+.55,3.91,.37,'#5b9ebd',S,false);
 // Separate stairs rising to residential door left, no claims of hall interior access.
 const N=group('t79-neighbor-external-stair');N.userData.isHall=false;
 for(let i=0;i<13;i++)box('t79-metal-stair-tread',-4.42,.07+i*.206,F+2.73-i*.17,1.07,.055,.25,'#868e89',N);
 for(const x of [-4.95,-3.89]){rod('t79-stair-rail',[x,.9,F+2.76],[x,3.65,F+.55],.052,'#65716e',N);for(let i=0;i<5;i++)rod('t79-stair-rail-vertical',[x,.13+i*.58,F+2.72-i*.53],[x,1.10+i*.58,F+2.72-i*.53],.033,'#76807b',N)}
 box('t79-neighbor-upper-brown-door',-4.01,3.11,F+.39,1.0,2.30,.09,'#665546',N);
 const R=group('t79-right-neighbor');R.userData.isHall=false;if(context){box('t79-neighbor-white-tile-host',8.16,0,-.1,6.6,22.9,D,'#cbc9be',R);box('t79-neighbor-dark-brick-base',8.16,0,F+.04,6.6,2.38,.13,'#674d45',R);for(let j=0;j<7;j++){const y=3.3+2.65*j;window('t79-neighbor-mixed-cage',7.1,y,F+.06,3.2,1.65,white,j%2?'#9b927e':'#c4c8b9',.58,R);window('t79-neighbor-right-cage',10.23,y,F+.06,2.63,1.68,white,j%2?'#58685c':'#d1d1bb',.48,R)}box('t79-neighbor-door',8.12,.0,F+.13,.88,2.13,.09,'#8b8471',R);}
 const L=group('t79-left-context');L.userData.isHall=false;if(context){box('t79-left-neighbor-host',-8.35,0,.0,7.0,H,D,'#bdb5a4',L);for(let j=0;j<7;j++)window('t79-left-context-security-window',-7.8,3.7+j*2.75,F+.10,5.4,1.68,'#dfddd0',j%2?'#597b69':'#8c7b63',.62,L);box('t79-neighbor-storefront',-7.83,.55,F+.25,5.5,2.55,.15,'#777b72',L);}
 const P=group('t79-historical-sideboard');P.visible=false;P.userData={date:'2020-10/2022-10',textVerified:false,notVisible2025:true};box('t79-historical-blue-side-box',4.47,5.15,F+.55,.24,1.48,1.05,'#254b7c',P);
 box('t79-street-asphalt',0,-.18,F+3.3,22,.15,4.9,'#6f7476',s);box('t79-red-curb-line',0,-.007,F+1.42,15,.018,.075,'#a3463c',s);
 return {s}
}
