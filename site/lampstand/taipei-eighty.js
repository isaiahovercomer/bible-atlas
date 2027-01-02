import * as T from '../vendor/three/three.module.min.js';
// 2025-12、2025-01、2022-11街景；二樓正面招牌與歷史側牌。
export function taipeiEighty(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={sharedHost:true,hallFloor:2,exactEntranceVerified:false,roofScriptureVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2025-12',historicSignDate:'2022-11',hostFloors:7};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.92/(vertical?1:t.length),cv.height*.88/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=10.8,D=13.0,F=D/2,H=21.65,tile='#c5c2b7',brown='#877c6e',white='#e6e5d8',glass='#3d5660',gray='#70746e',red='#b83330',rail='#4e5752';
 const K=group('t80-shared-building');K.userData.isHall=false;
 function ceramic(n,x,y,z,w,h,d,p=K){let q=box(n,x,y,z,w,h,d,tile,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=48;cv.height=32;const g=cv.getContext('2d');g.fillStyle='#a9aaa3';g.fillRect(0,0,48,32);g.fillStyle='#d3d1c8';g.fillRect(1,1,46,30);const m=new T.CanvasTexture(cv);m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(Math.max(1,w*12),Math.max(1,h*14));m.colorSpace=T.SRGBColorSpace;q.material=new T.MeshStandardMaterial({map:m,roughness:.90});}return q}
 ceramic('t80-gray-white-brick-host',0,0,0,W,H,D,K);
 for(const x of [-5.08,-1.75,4.9])ceramic('t80-vertical-tiled-column',x,3.2,F+.08,.34,H-3.2,.36,K);
 function arc(n,x,y,r,h,z,c,p=K){const q=new T.Mesh(new T.CylinderGeometry(r,r,h,28,1,false,-Math.PI/2,Math.PI),mat(c));q.name=n;q.position.set(x,y+h/2,z);p.add(q);return q}
 function curved(n,x,y,r,wcolor,p=K){const q=group(n,p);arc('t80-rounded-bay-tile-apron',x,y,r,.78,F+.13,tile,q);arc('t80-curved-bay-top-tile',x,y+2.02,r,.34,F+.13,tile,q);for(let i=0;i<9;i++){const a=-Math.PI/2+(i+.5)*Math.PI/9;const pane=box('t80-curved-bay-glass',x+r*.995*Math.sin(a),y+.78,F+.13+r*.995*Math.cos(a),r*.341,1.27,.075,wcolor,q);pane.rotation.y=a;const frame=box('t80-curved-window-mullion',x+(r+.02)*Math.sin(a-.17),y+.76,F+.13+(r+.02)*Math.cos(a-.17),.045,1.32,.055,wcolor===glass?'#404a47':white,q);frame.rotation.y=a-.17;}
  for(let j=0;j<3;j++)for(let i=0;i<15;i++){const a=-Math.PI/2+i*Math.PI/14;let t=box('t80-curved-tile-joint',x+(r+.007)*Math.sin(a),y+j*.26,F+.13+(r+.007)*Math.cos(a),.014,.78,.013,'#a6a69e',q);t.rotation.y=a}
  return q}
 function wide(n,x,y,w,mode,p=K){const q=group(n,p);
  const slab=ceramic('t80-rounded-balcony-slab',x,y,F+.43,w,.63,.89,q);arc('t80-rounded-left-corner',x-w/2+.32,y,.32,.63,F+.45,tile,q);arc('t80-rounded-right-corner',x+w/2-.32,y,.32,.63,F+.45,tile,q);
  box('t80-wide-window-dark-recess',x,y+.68,F+.10,w-.20,1.66,.085,glass,q);
  if(mode==='open'){for(let i=0;i<14;i++)box('t80-balcony-upright',x-w/2+.18+i*(w-.36)/13,y+.62,F+.83,.038,.82,.05,rail,q);box('t80-balcony-top-rail',x,y+1.40,F+.83,w-.17,.06,.07,rail,q);for(let i=0;i<4;i++)box('t80-plant-pot',x-w*.30+i*w*.20,y+.69,F+.65,.34,.22,.30,i%2?'#768b53':'#938875',q)}
  else{const col=mode==='white'?white:'#496573';for(let i=0;i<5;i++){let px=x-w/2+.12+(i+.5)*(w-.24)/5;box('t80-wide-window-pane',px,y+.71,F+.84,(w-.24)/5-.07,1.61,.067,mode==='white'?'#a9b5b2':glass,q);box('t80-wide-window-frame',px-(w-.24)/10,y+.68,F+.90,.067,1.70,.075,col,q);}
   box('t80-wide-window-cornice',x,y+2.33,F+.59,w,.13,.62,col,q);}
  return q
 }
 // Rows follow camera-visible two vertical bays: six residential levels above first floor.
 for(let j=0;j<6;j++){let y=3.35+j*2.92;curved(j===0?'t80-curved-bay':'t80-curved-bay-upper',-2.92,y,1.22,j===0||j===2||j===4?'#aeb9b4':glass,K);
  if(j>0)wide('t80-right-balcony',1.83,y,4.25,j===2?'blue':j===3?'open':j===4?'open':'open',K);}
 // Exact hall frontage is only the sign-bearing 2F bay, not all floors.
 const E=group('t80-hall-second-floor-front');E.userData={isHall:true,hallFloor:2,unitBoundaryVerified:false};
 box('t80-2f-curtained-window',1.83,3.37,F+.76,4.18,2.18,.115,'#a8b4b1',E);
 for(let i=0;i<18;i++)box('t80-curtain-fold',.03+i*.211,3.46,F+.835,.045,1.98,.016,i%2?'#8f9f9d':'#cad0c4',E);
 for(const x of [-.25,3.91])box('t80-white-window-side-frame',x,3.37,F+.90,.12,2.25,.11,white,E);for(const y of [3.36,5.49])box('t80-white-window-cross-frame',1.83,y,F+.91,4.20,.12,.11,white,E);
 const S=group('t80-horizontal-sign',E);box('t80-sign-frame',1.83,5.65,F+.85,4.42,.86,.24,'#d0cfc4',S);box('t80-sign-white-left',.735,5.70,F+1.0,2.15,.76,.036,'#eee9d9',S);box('t80-sign-red-right',2.89,5.70,F+1.0,2.16,.76,.036,red,S);
 words('t80-sign-left','台北市召會',.735,6.08,F+1.04,2.02,.56,'#b32a26',S,false);words('t80-sign-right','第八十聚會所',2.89,6.08,F+1.04,2.04,.55,'#f1e8d3',S,false);
 for(const x of [-4.5,-1.48,4.42]){box('t80-2f-ac-unit',x,3.66,F+.38,.87,.78,.48,'#c5c5b9',E);box('t80-ac-grille',x,3.77,F+.66,.57,.54,.025,'#747d77',E)}
 for(let i=0;i<30;i++)box('t80-low-black-rail',-4.95+i*.32,3.30,F+1.04,.035,.44,.04,rail,E);box('t80-low-rail-cap',-.3,3.71,F+1.05,9.6,.06,.06,rail,E);
 // Street-level separate storefront and narrow common entry. No claimed hall stairs.
 const G=group('t80-ground-context');G.userData.isHall=null;
 box('t80-dark-storefront',-.32,.10,F+.13,9.65,2.62,.17,'#424b4c',G);
 for(let i=0;i<9;i++)box('t80-gray-panel-seam',-4.84+i*1.10,.1,F+.24,.023,2.6,.022,'#313b3c',G);
 box('t80-black-single-door',-3.0,.1,F+.27,.93,2.62,.10,'#292e2d',G);box('t80-dark-door-small-red-paper',-3.0,1.76,F+.34,.23,.47,.022,'#953a32',G);
 box('t80-gray-marquee',-.4,2.70,F+.58,9.81,.73,1.02,'#b9b6a9',G);for(let i=0;i<12;i++)box('t80-weather-streak',1.86+i*.18,2.76,F+1.11,.07+(i%3)*.02,.47+(i%4)*.045,.01,i%3?'#9d9b90':'#777970',G);
 const C=group('t80-common-door',G);C.userData.isHallAccessVerified=false;box('t80-beige-door',5.18,.07,F+.24,1.04,2.45,.13,'#a6a59b',C);box('t80-entry-grille',5.18,1.57,F+.33,.74,.65,.035,'#575c54',C);for(let i=0;i<9;i++)box('t80-grille-upright',4.85+i*.083,1.57,F+.36,.02,.65,.024,'#b5b7ac',C);for(let i=0;i<4;i++)box('t80-grille-cross',5.18,1.58+i*.17,F+.37,.75,.025,.02,'#b5b7ac',C);
 for(let i=0;i<7;i++){box('t80-shared-mailbox',4.42,.13+i*.30,F+.37,.41,.26,.17,'#a8a49a',C);box('t80-mailbox-slot',4.42,.30+i*.30,F+.47,.30,.028,.02,'#4b514d',C);}
 box('t80-public-pavement',0,-.10,F+2.0,18,.10,2.6,'#b3aea5',G);
 box('t80-roof-curved-parapet',0,H-.17,F+.02,W,.45,.37,tile,K);arc('t80-roof-left-rounded-end',-4.97,H-.17,.43,.45,F+.09,tile,K);arc('t80-roof-right-rounded-end',4.97,H-.17,.43,.45,F+.09,tile,K);ceramic('t80-roof-stair-tower',4.17,H-.04,-4.33,2.12,2.15,2.9,K);box('t80-roof-tower-dark-opening',4.17,H+.83,-2.86,1.02,.68,.06,'#52615f',K);box('t80-roof-tower-cap',4.17,H+2.10,-4.33,2.31,.16,3.08,'#b1b0a6',K);
 const N=group('t80-neighbor-context');N.userData.isHall=false;if(context){for(const [x,side] of [[-10.0,-1],[10.0,1]]){ceramic('t80-neighbor-tiled-host',x,0,0,8.2,H,D,N);for(let j=0;j<6;j++){const y=3.35+j*2.92;curved('t80-neighbor-rounded-bay',x+side*2.3,y,1.05,j%2?glass:'#aeb9b4',N);wide('t80-neighbor-wide-bay',x-side*1.45,y,3.75,j%3?'blue':'open',N);}box('t80-neighbor-shop-awning',x,2.55,F+.37,7.8,.58,.85,'#3c3f3c',N);box('t80-neighbor-shopfront',x,.13,F+.15,7.65,2.36,.08,side===-1?'#777870':'#756454',N);if(side===-1)for(let i=0;i<16;i++)box('t80-neighbor-shutter-slats',x,.20+i*.14,F+.23,7.6,.035,.024,'#94958b',N);}}
 const hist=group('t80-historical-board');hist.visible=false;hist.userData={date:'2022-11',textVerified:false,notVisible2025:true};box('t80-historical-white-projecting-board',4.50,3.64,F+.77,.19,3.62,1.02,'#d7d5c9',hist);box('t80-historical-red-edge',4.50,3.64,F+1.30,.19,3.62,.05,'#b84836',hist);
 return {s}
}
