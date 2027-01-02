import * as T from '../vendor/three/three.module.min.js';
// 2024-07金德路130號、2018-10公眾360及官方建築照片。
export function taoyuanThree(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={streetDate:'2024-07',entrancePhotoDate:'2018-10',documentedMeetingFloors:[1,2,3],visibleLevels:4,entranceVerified:true,roofScriptureVerified:false,garageVerified:false,interiorLayoutVerified:false,footprintSurveyed:false};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}

 const E=group('ty3-hall-envelope'),pink='#c7afa2',green='#56887a',gray='#85837f',red='#a64532',gold='#b9984b',white='#efeee4';E.userData={isHall:true};
 function brick(n,x,y,z,w,h,d,c,p=E){const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#857f76';g.fillRect(0,0,128,64);g.fillStyle=c;for(const yy of [2,34])for(let i=-1;i<3;i++)g.fillRect(i*64+(yy===34?34:2),yy,60,28);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,w*3.5),Math.max(1,h*6));q.material=new T.MeshStandardMaterial({map:tx,roughness:.95})}return q;}
 const F=4.5,W=11.8,D=9,H=13.6;
 brick('ty3-green-lower-mass',0,0,0,W,6.2,D,green);brick('ty3-pink-upper-main',0,6.2,0,W,6.5,D,pink);
 brick('ty3-scripture-projection',2.1,6.1,4.35,6.55,7.5,.55,pink);brick('ty3-left-roof-parapet',-3.65,12.65,0,4.25,.35,D,pink);
 for(const [x,y] of [[-3.65,7.2],[-3.65,10.25],[-3.65,3.95]]){box('ty3-window-recess',x,y,F+.025,3.15,1.62,.08,'#525b54',E);for(let i=0;i<24;i++)box('ty3-window-horizontal-louver',x,y+.06+i*.064,F+.09,2.96,.029,.04,'#c3c2b4',E);for(const u of [-1.51,0,1.51])box('ty3-window-frame',x+u,y,F+.12,.055,1.64,.07,'#95988b',E)}
 for(let j=0;j<2;j++){const y=4.05;const x=-4.45+j*1.7;box('ty3-ac-box',x,y,F+.30,1.12,.78,.47,'#d5d2c5',E);const q=new T.Mesh(new T.RingGeometry(.23,.30,24),new T.MeshBasicMaterial({color:'#727769',side:T.DoubleSide}));q.position.set(x,y+.40,F+.55);E.add(q)}
 const V=group('ty3-verse-wall',E);box('ty3-white-panel',2.1,6.36,4.72,5.72,6.65,.09,white,V);for(let i=0;i<=4;i++)box('ty3-panel-grid-vertical',-.76+i*1.43,6.36,4.78,.023,6.65,.017,'#96978f',V);for(let i=0;i<=7;i++)box('ty3-panel-grid-horizontal',2.1,6.36+i*.95,4.78,5.72,.025,.018,'#a2a39b',V);
 words('ty3-verse-1','耶穌說：',4.25,10.86,4.81,1.20,3.81,'#ab4337',V,true);words('ty3-verse-2','我就是道路、',2.85,9.80,4.81,1.29,5.55,'#ab4337',V,true);words('ty3-verse-3','真理、生命。',1.42,9.80,4.81,1.25,5.55,'#ab4337',V,true);words('ty3-verse-reference','約翰福音第十四章六節',.02,9.73,4.81,.73,5.73,'#ac493b',V,true);
 const R=group('ty3-red-tile-eaves',E);for(let i=0;i<34;i++){const x=-5.99+i*.36;const q=box('ty3-red-tile',x,2.97,F+.30,.35,.12,.96,i%3===0?'#a94b39':'#b75d45',R);q.rotation.x=.37;for(let j=0;j<3;j++){const a=box('ty3-red-tile-course',x,3.05+j*.12,F+.60-j*.28,.35,.040,.30,red,R);a.rotation.x=.37;}}
 for(let i=0;i<25;i++){const z=-4.28+i*.355;if(Math.abs(z+.4)<2.0)continue;const a=box('ty3-red-side-tile',-6.05,2.95,z,.85,.13,.35,i%3===0?'#a94b39':'#b75d45',R);a.rotation.z=-.35;}
 for(const [x,w,y] of [[2.1,6.65,13.55],[-3.65,4.35,13.02]]){box('ty3-roof-red-edge',x,y,0,w,.17,D+.20,red,E);for(let j=0;j<3;j++)box('ty3-dark-roof-cornice',x,y-.42+j*.11,F+.09,w,.05,.18,'#4e524c',E);}
 const C=group('ty3-corner-sign',E);brick('ty3-gray-name-wall',-3.75,0,F+.26,4.18,2.9,.32,gray,C);
 for(const [t,n,y] of [['桃園市召會','ty3-corner-name',2.07],['三會所','ty3-corner-three',1.55]])words(n,t,-3.75,y,F+.435,3.6,.48,gold,C);words('ty3-corner-english','The Church in Taoyuan - Hall 3',-3.75,1.04,F+.437,3.72,.23,gold,C,false,'"Times New Roman",serif');
 box('ty3-wall-white-band',-3.75,.84,F+.431,4.1,.11,.035,'#c5c3bb',C);for(const x of [-5.05,-3.10])box('ty3-name-light',x,2.74,F+.49,.34,.07,.27,'#555752',C);
 const A=group('ty3-west-entry-zone',E);box('ty3-small-human-door',-.6,.12,F+.05,1.06,2.23,.11,'#696f68',A);box('ty3-doorplate-white',-1.36,1.50,F+.14,.28,.20,.036,'#e7e1e8',A);words('ty3-doorplate-130','130',-1.36,1.61,F+.17,.25,.14,'#755e95',A,false,'"Arial",sans-serif');box('ty3-mailbox',-1.36,1.08,F+.15,.25,.26,.13,'#95948a',A);
 brick('ty3-pink-low-wall',2.75,0,F+.08,4.6,1.75,.18,pink,A);box('ty3-low-wall-grille',2.75,1.75,F+.14,4.6,.60,.1,'#8a8d7c',A);for(let i=0;i<23;i++)box('ty3-low-wall-grille-bar',.57+i*.20,1.75,F+.218,.045,.60,.03,'#b4b7a3',A);
 const canopy=group('ty3-green-canopy',A);for(let j=0;j<9;j++){const a=j*Math.PI/18;const q=box('ty3-green-awning-panel',2.7,2.39+.53*Math.cos(a),F+.18+.57*Math.sin(a),4.86,.09,.16,'#679b8b',canopy);q.rotation.x=a;}for(let x=.4;x<5.2;x+=.57)box('ty3-canopy-light-rib',x,2.56,F+.43,.042,.28,.68,'#c5c8bb',canopy);
 const S=group('ty3-side-entry',E);S.position.set(-6.10,0,-.4);S.rotation.y=-Math.PI/2;S.userData={entryPhotoDate:'2018-10',currentConditionNotFullyVerified:true};
 for(const x of [-3.7,3.55]){brick('ty3-side-gray-boundary',x,0,0,2.5,2.57,.35,gray,S);box('ty3-side-wall-white-line',x,.87,.19,2.5,.09,.045,'#c3c1b9',S);}
 for(const [n,t,y] of [['ty3-side-mystery','極大的奧祕',1.82],['ty3-side-church','基督與召會',1.29]])words(n,t,-3.7,y,.22,2.25,.33,gold,S);
 for(const x of [-1.65,1.65])brick('ty3-arch-stone-pier',x,0,.06,.52,2.75,.53,gray,S);
 for(let i=0;i<20;i++){const a=Math.PI*i/19;const q=box('ty3-arch-voussoir',1.69*Math.cos(a),2.59+1.29*Math.sin(a),.06,.32,.43,.50,gray,S);q.rotation.z=a-Math.PI/2;}
 box('ty3-arch-dark-plaque',0,2.56,.21,2.85,.64,.14,'#444c48',S);words('ty3-arch-sign','耶穌是主',0,2.89,.29,2.48,.47,gold,S);
 for(let i=0;i<18;i++)box('ty3-main-metal-gate-bar',-1.41+i*.165,.08,.11,.045,2.22,.08,'#394845',S);for(const y of [.10,.76,1.46,2.24])box('ty3-main-metal-gate-rail',0,y,.13,3.03,.06,.08,'#394845',S);
 for(let i=0;i<9;i++){let a=i*Math.PI/18;const q=box('ty3-blue-entry-canopy-panel',0,2.20+.40*Math.cos(a),.24+.78*Math.sin(a),3.12,.07,.19,'#6194a8',S);q.rotation.x=a;}for(const x of [-1.55,-.77,0,.77,1.55])box('ty3-blue-canopy-rib',x,2.32,.62,.055,.28,.84,'#c8d2cd',S);
 for(let i=0;i<8;i++){const x=-5.65+i*.52;const y=.14;const q=new T.Mesh(new T.SphereGeometry(.28,8,6),mat(i%3?'#68864d':'#456b42'));q.scale.y=1.4;q.position.set(x,y+.27,F+.64);E.add(q);}
 box('ty3-front-planter-wall',-3.65,0,F+.69,4.65,.44,.25,gray,E);
 const N=group('ty3-neighbor-128');N.userData={isHall:false,number:128};if(context){box('ty3-neighbor-cream-tile',8.15,0,-.1,4.18,9.25,8.7,'#b6a89b',N);for(let i=0;i<22;i++)box('ty3-neighbor-silver-shutter',8.15,.08+i*.105,F+.02,3.75,.082,.10,'#a1a39b',N);for(let j=0;j<2;j++){box('ty3-neighbor-grid-window',8.15,4.2+j*2.25,F+.02,3.38,1.46,.10,'#82928a',N);for(let i=0;i<12;i++)box('ty3-neighbor-grid-bar',6.58+i*.28,4.2+j*2.25,F+.1,.048,1.46,.055,'#d5d4c8',N);}}
 return {s}
}
