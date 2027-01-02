import * as T from '../vendor/three/three.module.min.js';
// 2026-01 寶慶路428、430、417號雙向街景；2015-04南面歷史招牌。
export function taoyuanThirteen(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={streetDate:'2026-01',historicSignDate:'2015-04',sharedHost:true,documentedFloors:17,meetingFloor:2,unitVerified:false,entranceVerified:false,roofScriptureVerified:false,garageVerified:false,interiorLayoutVerified:false,dimensionsEstimated:true};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=27,D=20,F=D/2,H=54.0,tile='#c9b4a3',peach='#c5a38f',cream='#d5c6b9',dark='#514944',blue='#92aab3',glass='#6d8083',green='#668578',silver='#c2c2b4',red='#ac342a';
 const E=group('ty13-shared-host');E.userData={isHall:false,sharedHost:true,meetingFloor:2};
 function tiles(n,x,y,z,w,h,d,c,p=E){const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#706564';g.fillRect(0,0,64,64);g.fillStyle=c;for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++)g.fillRect(xx*16+1,yy*16+1,14,14);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,w*1.22),Math.max(1,h*1.22));q.material=new T.MeshStandardMaterial({map:tx,roughness:.95});}return q;}

 // Leave a genuine deep arcade. The lower core is recessed, not a solid facade.
 tiles('ty13-upper-envelope',0,6.15,0,W,H-6.15,D,tile,E);
 tiles('ty13-ground-recessed-core',0,0,-2.05,W,6.15,D-4.1,peach,E);
 box('ty13-arcade-floor',0,.0,0,W,.10,D,'#ad867b',E);
 const arcade=group('ty13-recessed-arcade',E);arcade.userData={publicExterior:true,entranceVerified:false};
 const back=F-3.8,cols=[-13.0,-3.65,5.9,13.0];
 for(const x of cols){tiles('ty13-deep-square-column',x,.10,F-.18,.95,6.05,1.25,peach,arcade);}
 for(let x=-13;x<13;x+=.48)box('ty13-arcade-floor-joint',x,.11,F-1.8,.018,.01,3.8,'#98766c',arcade);
 for(let z=F-3.55;z<F+.3;z+=.42)box('ty13-arcade-floor-cross',0,.11,z,W,.01,.018,'#98766c',arcade);
 box('ty13-arcade-silver-ceiling',0,5.88,F-1.7,W,.12,3.8,'#857c71',arcade);
 for(let k=0;k<72;k++)box('ty13-ceiling-slat',-13.1+k*.369,5.84,F-1.70,.026,.06,3.6,'#655f55',arcade);
 for(const x of [-10,-6,0,4,9])box('ty13-ceiling-square-light',x,5.72,F-1.9,.45,.12,.40,'#d1c8b5',arcade);
 for(const [x,w] of [[-10.4,2.0],[-6.6,1.7],[1.0,1.5],[8.5,1.6],[11.4,2.0]]){box('ty13-recessed-upper-window',x,4.09,back+.04,w,1.16,.13,'#5c6464',arcade);box('ty13-window-silver-sill',x,4.08,back+.14,w,.08,.13,silver,arcade);for(let j=0;j<5;j++)box('ty13-low-window-grille',x-w/2+j*w/4,4.12,back+.18,.035,1.05,.032,silver,arcade);}
 // Latest visible first-floor shops are context only.
 const now=group('ty13-current-ground',arcade);now.userData={isHall:false,date:'2026-01'};
 const rest=group('ty13-restaurant',now);rest.userData={isHall:false,publicBusiness:true};
 box('ty13-restaurant-white-front',-8.32,.10,back+.58,8.5,3.65,.24,'#ddd9d0',rest);
 box('ty13-restaurant-large-gray-glass',-9.7,.35,back+.75,3.4,2.53,.07,'#7c929d',rest);
 box('ty13-restaurant-wood-door',-7.64,.33,back+.75,1.1,2.51,.08,'#ac8c64',rest);
 box('ty13-laundry-glass-entry',-5.48,.33,back+.75,1.65,2.52,.10,'#596765',rest);
 words('ty13-restaurant-korean-name','한성 포차',-9.7,3.34,back+.77,2.7,.45,'#313842',rest,false,'"Microsoft JhengHei",sans-serif');
 words('ty13-restaurant-zh','韓城餐酒館',-9.65,2.98,back+.78,2.6,.24,'#3d3d3b',rest);
 words('ty13-laundry-label','24H自助洗衣',-5.45,3.31,back+.79,2.4,.26,'#4c4b45',rest);
 box('ty13-doorplate-428-base',-6.7,1.55,back+.80,.24,.30,.035,'#d7d4cc',rest);
 words('ty13-doorplate-428','428',-6.7,1.70,back+.826,.22,.12,'#48736c',rest,false,'"Arial",sans-serif');
 const entry=group('ty13-visible-door-bay',arcade);entry.userData={hallExclusive:false,exactEntranceVerified:false};
 box('ty13-recessed-metal-door',-2.65,.19,back+.23,1.32,2.70,.11,'#a7a7a0',entry);box('ty13-blue-transom',-2.65,2.81,back+.31,1.34,.40,.06,'#47768a',entry);box('ty13-door-handle',-2.11,1.19,back+.35,.055,.42,.07,'#68675b',entry);
 box('ty13-square-grid-door',-.95,.18,back+.25,1.72,2.65,.10,'#747b73',entry);for(let j=0;j<10;j++)box('ty13-grid-vertical',-1.76+j*.18,.19,back+.34,.037,2.64,.045,silver,entry);for(let j=0;j<13;j++)box('ty13-grid-horizontal',-.95,.2+j*.20,back+.36,1.69,.034,.04,silver,entry);
 box('ty13-context-menu-board',2.17,.55,back+.26,2.15,2.14,.065,'#c1aaa5',entry);for(let j=0;j<4;j++)for(let k=0;k<3;k++){const q=new T.Mesh(new T.CircleGeometry(.16,10),new T.MeshBasicMaterial({color:['#ae9877','#c4b79b','#8b7b67'][(j+k)%3]}));q.position.set(1.57+j*.4,1.15+k*.49,back+.3);entry.add(q);}
 const soy=group('ty13-soy-store',now);soy.userData={isHall:false,publicBusiness:true};
 box('ty13-soy-dark-ribbed-fascia',9.35,3.65,F+.045,6.3,.86,.25,'#404847',soy);for(let j=0;j<42;j++)box('ty13-soy-rib',6.25+j*.15,3.66,F+.20,.025,.84,.045,'#65706b',soy);words('ty13-soy-name','永和豆漿',9.35,4.04,F+.24,5.38,.63,'#d48c5d',soy);
 box('ty13-soy-glass-entry',9.4,.19,back+.28,5.7,3.1,.08,'#455d55',soy);
 box('ty13-soy-orange-projecting',6.2,4.50,F+.35,.18,2.32,1.00,'#c67c3e',soy);
 // One actual vertical two-faced lightbox, with opposite sides oriented to street.
 const sign=group('ty13-projecting-sign',E);sign.position.set(-3.65,-.55,F+1.75);sign.userData={northFaceVerified:'2026-01',southFaceHistoricallyVerified:'2015-04',southCurrentPartiallyObscured:true};
 box('ty13-lightbox-white',0,5.05,0,.20,3.12,1.48,'#e4e0d4',sign);for(const y of [4.75,7.08])box('ty13-lightbox-bracket',-3.65,y,F+.56,.13,.12,1.14,'#81796d',E);
 const north=group('ty13-north-face',sign);north.position.x=-.108;north.rotation.y=-Math.PI/2;
 words('ty13-north-jesus','耶穌是主',0,6.79,.013,1.35,2.48,red,north,true);
 box('ty13-north-red-foot',0,5.09,.014,1.34,.40,.018,red,north);words('ty13-north-footer','桃園市召會',0,5.29,.029,1.27,.33,'#eee6d5',north);
 const south=group('ty13-south-face',sign);south.position.x=.108;south.rotation.y=Math.PI/2;south.userData={historicTextDate:'2015-04',currentCompleteTextVerified:false};
 words('ty13-south-love','神愛世人',0,6.79,.013,1.35,2.48,red,south,true);box('ty13-south-red-foot',0,5.09,.014,1.34,.40,.018,red,south);words('ty13-south-footer','桃園市召會',0,5.29,.029,1.27,.33,'#eee6d5',south);
 // Current view does NOT invent the former horizontal board or beige awning.
 const old=group('ty13-historical-awning',E);old.visible=false;old.userData={date:'2015-04',partialReconstruction:true,current:false};
 box('ty13-2015-white-board',1.1,5.01,F+.51,9.0,.93,.13,'#e7e0d0',old);words('ty13-historic-name','桃園市召會寶慶會所',1.1,5.475,F+.59,8.64,.83,red,old);
 const aw=box('ty13-2015-beige-sloped-awning',1.1,4.70,F+.92,9.0,.13,2.25,'#c7bba0',old);aw.rotation.x=.32;box('ty13-2015-awning-lip',1.1,4.33,F+1.92,9,.28,.11,'#b9ad95',old);
 const old7=group('ty13-historic-left-shop',old);old7.userData={isHall:false,date:'2015-04'};box('ty13-historic-convenience-gray-glass',-8.35,.3,back+.18,7.8,3.3,.075,'#576b62',old7);
 for(const [y,c] of [[3.8,'#c14636'],[4.06,'#378268'],[4.61,'#cf8c55']])box('ty13-historic-shop-stripe',-8.35,y,F+.14,8.6,.22,.15,c,old7);words('ty13-historic-shop-label','7-ELEVEN',-8.35,4.38,F+.24,3.6,.42,'#e6ded2',old7,false,'"Arial",sans-serif');
 // Residential facade bands, paired recessed bays separated with full-height tile ribs.
 function bay(n,x,y,w,p,cage=false,canopy=false){box(n+'-recess',x,y,F+.045,w,1.56,.075,dark,p);box(n+'-glass',x,y+.19,F+.13,w-.25,1.18,.08,glass,p);for(let j=0;j<=Math.round(w/.78);j++)box(n+'-window-frame',x-w/2+.12+j*(w-.24)/Math.round(w/.78),y+.19,F+.21,.05,1.18,.06,silver,p);tiles(n+'-parapet',x,y-.13,F+.30,w+.12,.46,.63,tile,p);if(cage){box(n+'-cage-bottom',x,y+.28,F+.59,w,.055,.75,silver,p);for(let j=0;j<Math.ceil(w/.22);j++)box(n+'-cage-bar',x-w/2+j*.22,y+.29,F+.93,.032,1.23,.045,silver,p);for(let j=0;j<4;j++)box(n+'-cage-crossbar',x,y+.32+j*.38,F+.95,w,.033,.045,silver,p);if(canopy)box(n+'-green-awning',x,y+1.56,F+.58,w+.2,.07,.91,green,p);}}
 const front=group('ty13-residential-front',E);front.userData={isHall:false};
 for(let f=3;f<=17;f++){const y=6.36+(f-3)*3.12,p=group('ty13-upper-floor-'+f,front);p.userData={isHall:false};
  tiles('ty13-horizontal-beam',0,y-.19,F+.10,W,.46,.41,(f<=5?peach:cream),p);
  if(f<=5)box('ty13-low-blue-trim',0,y+.24,F+.33,W,.13,.04,blue,p);
  bay('ty13-left-bay',-10.4,y+.64,4.1,p,f%3!==0,f%3===1);box('ty13-small-square-window',-6.85,y+1.05,F+.06,.68,.64,.08,glass,p);
  bay('ty13-left-recess',-4.7,y+.66,2.85,p,f%4===0,false);
  bay('ty13-center-balcony',-.75,y+.60,3.5,p,f%2===0,f%5===0);
  bay('ty13-right-bay',4.35,y+.70,3.55,p,f%3!==1,f%3===0);
  box('ty13-right-small-square-window',7.01,y+1.07,F+.09,.63,.63,.08,glass,p);
  bay('ty13-rightmost-bay',10.35,y+.65,4.0,p,f%3!==2,f%4===0);
 }
 for(const x of [-13.15,-3.05,2.0,13.15])tiles('ty13-full-height-vertical-rib',x,6.1,F+.20,.64,H-6.13,.58,cream,E);
 const side=group('ty13-side-visible-envelope',E);side.position.x=W/2;side.rotation.y=Math.PI/2;
 for(let f=3;f<=17;f++){let y=6.6+(f-3)*3.12;tiles('ty13-side-horizontal-ledges',0,y-.25,.085,D,.42,.19,cream,side);for(const x of [-5.6,1.1,6.4]){box('ty13-side-recessed-window',x,y+.42,.08,2.06,1.23,.1,glass,side);if((f+Math.round(x))%3===0){for(let j=0;j<8;j++)box('ty13-side-silver-bars',x-.85+j*.22,y+.42,.38,.035,1.25,.04,silver,side);box('ty13-side-green-awning',x,y+1.68,.35,2.20,.09,.65,green,side);}}}
 const top=group('ty13-roof',E);top.userData.roofScriptureVerified=false;box('ty13-roof-edge',0,H-.14,0,W+.15,.25,D+.12,cream,top);
 box('ty13-red-brick-sidewalk',0,-.03,F+1.15,W+1.5,.05,2.35,'#a16058',E);
 const N=group('ty13-community-gate');N.userData={isHall:false,contextOnly:true};
 if(context){const x=-19.2;box('ty13-left-neighbor-column',x-5.1,0,F,1.04,8.5,1.05,tile,N);box('ty13-shared-gate-black',x,.2,F-1.17,8.6,3.3,.16,'#2a2f2d',N);for(let j=0;j<9;j++){const xx=x-3.98+j*.99;box('ty13-gate-gold-bar',xx,.2,F-1.05,.075,3.3,.06,'#bda45d',N);box('ty13-gate-gold-panel',xx,.62,F-1.05,.52,1.8,.05,'#9b8144',N);}
 for(let j=0;j<9;j++){const xx=x-4.4+j*1.10,bottom=5.0+.9*(1-((j-4)/4)**2);box('ty13-arch-blue-glazed-cell',xx,bottom,F-.02,1.06,8.0-bottom,.34,'#9aa9bb',N);for(let r=0;r<4;r++)box('ty13-arch-grid',xx,bottom+(8-bottom)*r/4,F+.16,1.06,.034,.03,'#626e78',N);}
 words('ty13-community-name','中國江山',x,7.18,F+.185,7.3,.96,'#c8b575',N);}
 N.visible=false;
 return {s}
}
