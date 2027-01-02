import * as T from '../vendor/three/three.module.min.js';
// 2024-12 中華路二段441巷兩個街景反向確認；細部比例為估算。
export function taipeiEightyfive(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={entranceVerified:true,roofScriptureVerified:false,garageVerified:false,floorExtentVerified:false,footprintSurveyed:false,streetDate:'2024-12',sharedCourtyard:true};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=8.6,D=8.2,F=D/2,H=10.3,stone='#585653',iron='#333836',white='#e3dfd0',blue='#849fa9',pale='#b5b8a8',red='#af353e';
 const E=group('t85-verified-exterior');E.userData={roomBoundaryVerified:false};
 box('t85-open-courtyard',0,-.12,1.2,8.4,.12,5.9,'#aead9e',E);
 box('t85-road',0,-.24,5.75,12.5,.11,3.6,'#858580',E);
 for(const x of [-3.6,-2.8,-2,-1.2,-.4,.4,1.2,2,2.8,3.6])box('t85-paving-seam',x,.006,1.1,.024,.01,5.1,'#939489',E);
 const M=group('t85-stone-gate-and-garden',E);
 box('t85-left-garden-wall',-3.25,0,F,2.0,1.06,.30,'#64605b',M);
 for(let j=0;j<4;j++)for(let i=0;i<6;i++)box('t85-left-wall-stone',-4.11+i*.34+(j%2)*.05,.08+j*.245,F+.163,.30,.205,.035,['#6e6760','#888074','#514d49','#a49a88'][(i*3+j)%4],M);
 box('t85-garden-wall-cap',-3.25,1.04,F,2.12,.12,.39,'#a8a293',M);
 box('t85-garden-soil',-3.35,.015,2.90,1.77,.19,1.62,'#615e46',M);
 for(let i=0;i<13;i++){const q=new T.Mesh(new T.SphereGeometry(.30+(i%4)*.065,10,7),mat(['#496d39','#6d8543','#859653','#54784b'][i%4]));q.name='t85-shrubs';q.position.set(-3.96+(i%5)*.29,.34+Math.floor(i/5)*.23,2.45+((i*7)%4)*.31);q.scale.set(1,.88,.93);M.add(q)}
 for(const x of [-2.10,2.0,4.0]){box('t85-irregular-dark-stone-post',x,0,F,.48,2.69,.52,stone,M);for(let j=0;j<8;j++)for(let i=0;i<2;i++)box('t85-post-stone',x+(i-.5)*.21,.08+j*.31,F+.27,.20,.27,.023,['#514e48','#827d72','#64625f','#424444'][(i+j)%4],M);box('t85-stone-cap',x,2.65,F,.59,.14,.62,'#64635f',M)}
 box('t85-green-doorplate',2,1.97,F+.294,.30,.23,.033,'#317555',M);words('t85-doorplate-10','10',2,2.085,F+.319,.27,.19,'#fff8dc',M,false,'"Arial",sans-serif');
 const G=group('t85-wide-wrought-gate',M);G.userData={publicGateVerified:true};
 for(const x of [-1.05,.96]){for(const y of [.10,1.1,2.15])box('t85-gate-rail',x,y,F+.06,1.93,.055,.085,iron,G);for(let i=0;i<11;i++){const xx=x-.91+i*.182;box('t85-gate-upright',xx,.10,F+.06,.045,2.10,.065,iron,G);const o=new T.Mesh(new T.TorusGeometry(.068,.018,6,13),mat(iron));o.position.set(xx+.033,1.56,F+.113);o.name='t85-ornamental-scroll';G.add(o);const q=new T.Mesh(new T.TorusGeometry(.066,.018,6,13),mat(iron));q.position.set(xx+.033,.54,F+.113);G.add(q)}for(const xx of [x-.94,x+.94])box('t85-gate-frame',xx,.08,F+.06,.083,2.18,.088,iron,G)}
 const P=group('t85-right-narrow-passage',M);P.userData={entryToHallVerified:false};box('t85-right-stone-lintel',3,2.42,F,2.05,.27,.52,stone,P);box('t85-right-passage-floor',3,0,2.9,1.55,.055,2.6,'#b8b5a9',P);
 for(let i=0;i<14;i++){const z=F-.20-i*.17;box('t85-mesh-vertical',2.25,.09,z,.027,2.06,.025,'#70756b',P)}for(let i=0;i<9;i++)box('t85-mesh-horizontal',2.25,.1+i*.24,2.8,.025,.025,2.5,'#70756b',P);
 // Signs are oriented along the lane, so their two faces can be inspected separately.
 const S=group('t85-two-sided-signs',E);S.position.set(-3.30,0,3.87);S.rotation.y=Math.PI/2;
 box('t85-tall-sign-pole',0,0,0,.12,4.95,.12,'#82847c',S);box('t85-vertical-name-lightbox',0,2.50,0,.59,2.40,.15,'#e7e6dd',S);box('t85-name-red-footer',0,2.50,0,.59,.61,.172,red,S);
 const rev=(q)=>{q.rotation.y=Math.PI;return q};
 words('t85-name-front','台北市召會',0,3.93,.083,.47,1.47,red,S,true);words('t85-name-front-line1','第八十五',0,2.93,.105,.52,.20,'#eee7d8',S);words('t85-name-front-line2','聚會所',0,2.68,.105,.50,.20,'#eee7d8',S);
 rev(words('t85-name-reverse','台北市召會',0,3.93,-.083,.47,1.47,red,S,true));rev(words('t85-name-reverse-line1','第八十五',0,2.93,-.105,.52,.20,'#eee7d8',S));rev(words('t85-name-reverse-line2','聚會所',0,2.68,-.105,.50,.20,'#eee7d8',S));
 for(const z of [-.085,.085]){const q=new T.Mesh(new T.RingGeometry(.09,.12,24),new T.MeshBasicMaterial({color:'#b5a89e',side:T.DoubleSide}));q.name='t85-pale-round-sign-mark';q.position.set(0,4.73,z);S.add(q)}
 box('t85-horizontal-sign-support',-1.02,.08,0,.14,2.08,.12,'#777b72',S);box('t85-horizontal-white-board',-1.02,.99,0,1.90,.86,.13,'#eae7db',S);
 words('t85-scripture-front','耶穌是主',-1.02,1.42,.075,1.78,.72,red,S);rev(words('t85-scripture-reverse','神愛世人',-1.02,1.42,-.075,1.78,.72,red,S));
 // Publicly visible entry and balcony facade only; no hidden room plan or verified floor count.
 const B=group('t85-visible-host-facade',E);B.userData={unitExtentVerified:false};
 box('t85-cream-ground-facade',0,0,-1.65,5.1,3.16,.23,white,B);box('t85-entry-glazed-screen',-.32,.12,-1.48,3.85,2.48,.10,'#788e88',B);
 for(let i=0;i<7;i++)box('t85-aluminum-entry-frame',-2.19+i*.62,.12,-1.405,.055,2.5,.06,'#deded1',B);for(const y of [.15,1.1,2.51])box('t85-entry-cross-frame',-.32,y,-1.405,3.85,.053,.08,'#dddccf',B);
 box('t85-light-green-awning',-.32,2.73,-1.0,4.25,.14,1.33,'#b7c0a1',B);box('t85-right-separate-door',2.13,.08,-1.46,.79,2.38,.09,'#827b6f',B);
 for(let j=0;j<2;j++){const y=3.16+j*2.65;box('t85-balcony-wall',0,y,-2.1,5.10,2.6,.18,j?blue:white,B);box('t85-balcony-floor',0,y,-1.38,5.23,.22,1.36,j?'#a2adb0':'#e4e3d7',B);box('t85-balcony-dark-glazing',0,y+.55,-1.98,4.46,1.59,.12,'#788785',B);for(let i=0;i<20;i++){let x=-2.42+i*.253;box('t85-balcony-grille',x,y+.22,-.72,.04,.91,.05,j?'#a8bfcb':iron,B);if(i%2===0){let q=new T.Mesh(new T.TorusGeometry(.10,.014,6,12),mat(j?'#b3cad2':iron));q.position.set(x+.10,y+.64,-.705);B.add(q)}}for(const yy of [y+.23,y+1.13])box('t85-balcony-railing',0,yy,-.72,5.1,.055,.06,j?'#b3cad2':iron,B)}
 box('t85-dark-roof-cover',0,8.55,-1.75,5.3,.18,2.3,'#545b5c',B);for(const x of [-2.5,2.5])box('t85-roof-visible-steel-column',x,8.71,-1.2,.10,1.37,.11,'#5f6260',B);box('t85-roof-corrugated-cover',0,10.08,-1.7,5.5,.14,2.60,'#4e5657',B);
 const N=group('t85-neighbor-context');N.userData={isHall:false,approximateContext:true};
 if(context){box('t85-left-white-neighbor',-4.08,0,-1.55,2.18,8.90,1.10,'#dfded1',N);box('t85-left-vertical-green-bay',-3.98,2.2,-.94,1.57,6.2,.23,'#78978b',N);for(let j=0;j<5;j++)box('t85-green-bay-divider',-3.98,2.42+j*1.38,-.806,1.57,.055,.044,'#c5cbc1',N);box('t85-tall-red-brick-neighbor',-5.8,0,-2.4,1.75,10.7,1.7,'#885b4e',N);box('t85-right-low-neighbor-wall',4.08,0,-1.0,1.10,2.71,1.7,'#aaa69a',N);box('t85-right-neighbor-tiled-cover',4.08,2.68,-.95,1.45,.15,2.0,'#636b62',N)}
 return {s}
}
