import * as T from '../vendor/three/three.module.min.js';
// 10 lane no.8, March 2025 north/south oblique and January 2023 public sign photo.
export function taipeiSixtysix(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),gray='#a5a5a0',tile='#d5cdbb',dark='#353a3b',glass='#747e75',white='#f0eee6',green='#76a889',steel='#b7b4a8';
 s.userData={sharedHost:true,visibleLevels:4,hallFloor:1,otherAddressModeled:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-03'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,latin=false){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*240);cv.height=Math.max(128,h*240);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.92/t.length*(latin?1.65:1),cv.height*.85))+'px '+(latin?'Georgia,serif':'"BTM Kai","Microsoft JhengHei",serif');g.fillText(t,cv.width/2,cv.height/2,cv.width*.96);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=8.6,D=13,F=D/2,H=12.2,P=group('t66-shared-apartment-host');P.userData.isHall=false;
 box('t66-four-visible-level-host',0,3.15,0,W,H-3.15,D,gray,P);
 box('t66-ground-recessed-mass',0,0,-.30,W-.22,3.15,D-.65,'#7b7c72',P);
 for(let i=0;i<3;i++){const y=3.30+i*2.96;box('t66-front-upper-window-strip',-1.1,y+.54,F+.05,6.20,1.78,.12,glass,P);
 for(let j=0;j<7;j++)box('t66-white-window-frame',-4.06+j*.98,y+.56,F+.15,.075,1.74,.09,white,P);
 if(i===0){box('t66-upper-green-awning',-1.1,y+2.39,F+.62,6.40,.10,1.32,green,P);for(let j=0;j<7;j++)box('t66-awning-frame',-4.04+j*.98,y+2.35,F+.65,.05,.08,1.35,'#50765f',P);box('t66-second-floor-white-balcony-sill',-1.10,y+.39,F+.63,6.35,.20,1.05,white,P)}
 else {box('t66-upper-metal-cage-bottom',-1.1,y+.42,F+.55,6.28,.12,.9,steel,P);box('t66-upper-metal-cage-top',-1.1,y+2.38,F+.55,6.28,.12,.9,steel,P)}
 for(let j=0;j<20;j++)box('t66-upper-window-guard',-4.22+j*.326,y+.58,F+1.08,.035,i===0?.63:1.76,.06,steel,P);
 for(let k=0;k<(i===0?3:2);k++)box('t66-upper-guard-horizontal',-1.1,y+.60+k*(i===0?.30:1.65),F+1.11,6.32,.045,.06,steel,P);
 if(i>0)for(let j=0;j<12;j++){const x=-4.0+j*.50;rod('t66-diamond-cage-lattice',[x,y+.6,F+1.12],[x+.45,y+2.27,F+1.12],.025,steel,P);rod('t66-diamond-cage-lattice',[x+.45,y+.6,F+1.13],[x,y+2.27,F+1.13],.025,steel,P)}
 }
 // Exposed corner side face with two window groups, green rain shelters and cream side fence below.
 for(let j=0;j<3;j++){for(let z of [-3.4,2.1]){const y=3.38+j*2.96;box('t66-side-window',-4.32,y+.48,z,.10,1.45,1.66,glass,P);for(let k=0;k<4;k++)box('t66-side-cage',-4.55,y+.50,z-.73+k*.48,.06,1.43,.045,steel,P);if(j===0)box('t66-side-green-awning',-4.65,y+2.02,z,.76,.09,1.82,green,P)}}
 box('t66-roof-metal-canopy',0,H+.35,0,W+.55,.19,D+.78,'#78918a',P).rotation.x=.075;
 for(const x of [-3.9,3.9])box('t66-roof-canopy-support',x,H-.05,4.7,.13,.70,.14,'#5b7470',P);
 const Q=group('t66-observed-signed-ground-front');
 const rounded=new T.Mesh(new T.CylinderGeometry(.82,.82,1.25,24,1,false,-Math.PI/2,Math.PI/2),mat(tile));rounded.name='t66-rounded-corner';rounded.position.set(-3.49,.625,F+.36);Q.add(rounded);
 box('t66-cream-ground-wall',-1.30,0,F+.35,4.38,1.25,.45,tile,Q);for(let i=0;i<22;i++)box('t66-cream-tile-seam',-3.43+i*.20,.02,F+.58,.012,1.19,.01,'#a6a196',Q);
 box('t66-ground-glass-behind-slats',-1.52,1.25,F+.20,4.18,1.65,.14,'#4a514c',Q);
 for(let i=0;i<21;i++)box('t66-black-vertical-slat',-3.63+i*.205,1.24,F+.35,.065,1.66,.12,dark,Q);
 for(let i=0;i<7;i++){const a=-Math.PI/2+i*Math.PI/12;const x=-3.49+.82*Math.sin(a),z=F+.36+.82*Math.cos(a);box('t66-curved-black-corner-slat',x,1.25,z,.07,1.64,.08,dark,Q)}
 box('t66-dark-canopy',-1.12,2.96,F+.55,6.96,.22,1.76,'#4d4a48',Q).rotation.x=.11;
 const B=group('t66-announcement-board',Q);
 box('t66-dark-board-frame',-1.40,.73,F+.61,4.05,1.55,.16,dark,B);
 box('t66-light-board-interior',-1.4,.81,F+.704,3.89,1.40,.035,'#b9b6a3',B);
 words('t66-chinese-name','台北市召會六十六會所',-1.40,2.37,F+.62,4.02,.43,white,Q);
 box('t66-english-black-strip',-1.40,2.00,F+.67,4.03,.30,.12,dark,B);
 words('t66-english-name','HALL 66 OF THE CHURCH IN TAIPEI',-1.40,2.15,F+.75,3.91,.25,white,B,true);
 words('t66-board-scripture','當信靠主耶穌，你和你一家都必得救。徒十六31',-1.40,1.94,F+.735,3.80,.21,'#8d484a',B);
 // Abstract notice paper color blocks: do not reproduce individual photographs or names.
 for(const [x,c] of [[-2.51,'#d2b0c8'],[-1.19,'#9dc4bd'],[.00,'#b6c4df']]){box('t66-notice-paper',x,.93,F+.733,1.09,.84,.015,c,B);for(let i=0;i<5;i++)box('t66-notice-abstract-mark',x,.99+i*.13,F+.746,.87,.035,.008,'#e7e3d8',B)}
 const E=group('t66-pedestrian-door',Q);E.position.x=1.76;box('t66-dark-narrow-entrance',0,.08,F+.18,1.36,2.67,.16,dark,E);
 for(let i=0;i<5;i++)box('t66-dark-door-vertical',-.59+i*.29,.10,F+.29,.055,2.59,.08,'#292e30',E);box('t66-silver-door-handle',.44,1.1,F+.35,.066,.47,.08,steel,E);
 for(const x of [1.0,2.62]){box('t66-dark-speckled-pier',x,0,F+.34,.40,2.95,.55,'#777b77',Q);box('t66-rectangular-wall-lamp',x,1.99,F+.65,.25,.61,.15,'#d8d4b4',Q)}
 const C=group('t66-shared-entry-context',P);C.userData.isHall=false;
 box('t66-shared-mailbox-door',3.46,.10,F+.16,1.53,2.55,.16,'#7d8580',C);box('t66-shared-door-transom',3.46,2.11,F+.28,1.46,.49,.08,'#79a199',C);
 if(context){box('t66-public-lane-ground',0,-.12,F+1.7,8.9,.1,3.35,'#92968f');box('t66-front-green-strip',-1.52,0,F+.86,4.04,.05,.35,'#708a58');}
 return {s}
}
