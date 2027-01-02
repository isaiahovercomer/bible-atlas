import * as T from '../vendor/three/three.module.min.js';
// 官方2016文章照片復原；168巷內無街景，未證實現況、側後立面及屋頂。
export function taoyuanTen(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={documentedFloors:4,publicHallFloors:[1,2],photoPublicationYear:2016,nearbyStreetDate:'2026-10',currentFacadeVerified:false,roofScriptureVerified:false,garageVerified:false,interiorLayoutVerified:false,orientationEstimated:true,dimensionsEstimated:true};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}





 const W=9.1,D=13.8,F=D/2,H=13.4,red='#a75e68',darkred='#90525c',green='#6b8b76',darkgreen='#49685e',light='#c5c5b7',glass='#9bb3ad';
 const E=group('ty10-unverified-envelope');E.userData={estimated:true,sideRearRoofVerified:false};box('ty10-neutral-side-rear-massing',0,0,-.16,W,H,D-.32,'#b3a39c',E);
 // Neutral upper/side volume shows only the documented four-storey mass, not a claim about hidden elevations.
 const P=group('ty10-photo-facade');P.userData={historicalPhotoOnly:true,publicationYear:2016};
 function tile(n,x,y,z,w,h,d,c,p=P){const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');g.fillStyle='#75565b';g.fillRect(0,0,64,64);g.fillStyle=c;for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++)g.fillRect(xx*16+1,yy*16+1,14,14);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,w*1.85),Math.max(1,h*1.85));q.material=new T.MeshStandardMaterial({map:tx,roughness:.94})}return q;}
 tile('ty10-red-tile-front',0,0,F-.025,W,H,.22,red);
 tile('ty10-right-red-return',3.85,0,F+.18,1.27,H,.62,darkred);
 for(let f=0;f<3;f++){const y=4.10+f*3.10;box('ty10-narrow-window-dark-recess',-.65,y-.05,F+.155,4.43,.89,.10,'#5f6561',P);box('ty10-narrow-window-green-gray-glazing',-.65,y,F+.222,4.14,.77,.045,glass,P);for(let j=0;j<=5;j++)box('ty10-narrow-window-mullion',-2.72+j*.828,y,F+.26,.036,.77,.044,light,P);box('ty10-flat-gray-green-window-brow',-.65,y+.82,F+.34,5.00,.15,.79,darkgreen,P);box('ty10-green-brow-underside',-.65,y+.78,F+.51,4.96,.075,.66,'#47594d',P);}
 const G=group('ty10-silver-grid-entry',P);G.userData.historicalPhotoOnly=true;box('ty10-entry-recess',-1.30,.12,F+.10,2.83,2.80,.08,'#4d6961',G);
 for(const x of [-1.93,-.67]){box('ty10-entry-glass-panel',x,.15,F+.19,1.20,2.59,.07,glass,G);for(let j=0;j<=8;j++)box('ty10-door-vert-grid',x-.57+j*.142,.16,F+.25,.025,2.55,.035,light,G);for(let j=0;j<=16;j++)box('ty10-door-horiz-grid',x,.17+j*.158,F+.25,1.18,.026,.039,light,G);box('ty10-door-opaque-midbar',x,1.20,F+.285,1.19,.12,.04,'#b4b8ad',G);}
 for(const x of [-2.57,-1.30,-.03])box('ty10-door-silver-jamb',x,.09,F+.30,.075,2.76,.07,light,G);box('ty10-door-top-frame',-1.3,2.86,F+.25,2.66,.095,.14,light,G);
 box('ty10-front-flat-canopy',0,3.19,F+.43,W-.25,.16,1.19,'#babc9a',P);box('ty10-front-canopy-dark-underside',0,3.13,F+.52,W-.22,.06,1.0,'#6e7969',P);for(const x of [-4.15,4.13])box('ty10-canopy-edge-frame',x,3.11,F+.42,.065,.14,1.18,green,P);
 const sign=group('ty10-historical-unreadable-signs',P);sign.userData.textUnverified=true;box('ty10-yellow-unreadable-plaque',.92,1.80,F+.187,.67,.31,.045,'#d7bc68',sign);for(const [x,y,w,h,c] of [[-2.98,1.61,.24,.26,'#e1e3cb'],[.04,1.19,.15,.18,'#d6dacf']])box('ty10-unreadable-door-side-label',x,y,F+.18,w,h,.032,c,sign);
 const L=group('ty10-green-covered-left-passage',P);L.userData={visibleFromHistoricEntryPhoto:true,depthEstimated:true};box('ty10-left-passage-pale-paving',-5.31,-.075,F-.25,1.36,.075,3.80,'#b7b9ac',L);for(const x of [-5.95,-4.65])for(const z of [F-1.87,F-.6,F+.69])box('ty10-green-frame-post',x,0,z,.085,2.63,.085,green,L);box('ty10-left-green-covered-passage-roof',-5.3,2.60,F-.65,1.54,.085,3.30,green,L);for(let j=0;j<4;j++)box('ty10-left-green-frame-roof-rib',-5.3,2.69,F-1.97+j*.99,1.51,.045,.045,light,L);
 box('ty10-front-step',-1.31,0,F+.52,2.93,.12,.72,'#a2a69a',G);box('ty10-front-approx-paving',0,-.065,F+1.07,W,.065,2.1,'#b9b2a5',P);
 const N=group('ty10-road-parking-neighbor');N.userData={isHall:false,nearbyStreetOnly:true,locationNotSurveyed:true,geometryOmitted:true};
 return {s}
}
