import * as T from '../vendor/three/three.module.min.js';
// 2025-04 front and east oblique: storefront name and scripture sign faces.
export function taipeiSixtyseven(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),tile='#a8a59a',brown='#766966',white='#e4e1d4',glass='#7ebbb6',metal='#bbbdb6',red='#ad4642',dark='#424847';
 s.userData={sharedHost:true,visibleLevels:4,hallFloor:1,unitBoundaryVerified:false,publicFrontageVerified:true,roofSurveyed:false,footprintSurveyed:false,streetDate:'2025-04'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,rot=0){let m=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(256,w*220);cv.height=Math.max(128,h*240);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.94/(vertical?1:t.length),cv.height*.86/(vertical?t.length:1)))+'px "BTM Kai","Microsoft JhengHei",serif';if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.98);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.name=n;q.position.set(x,y,z);q.rotation.y=rot;q.userData.text=t;p.add(q);return q}
 const W=12.0,D=16,F=8,H=13.2,P=group('t67-host');P.userData.isHall=false;
 box('t67-four-level-host',0,3.35,0,W,H-3.35,D,tile,P);
 box('t67-recessed-ground-core',0,0,-.9,W-.1,3.35,D-1.8,'#888980',P);
 for(let y of [3.55,6.75,9.85])box('t67-horizontal-brown-mosaic-band',0,y,F+.08,W,.47,.14,brown,P);
 box('t67-second-floor-turquoise-pane',-2.67,4.13,F+.15,5.30,2.30,.13,glass,P);
 for(let x of [-5.18,-4.32,-.87,.01])box('t67-white-glass-frame',x,4.1,F+.24,.075,2.36,.10,white,P);
 for(let y of [4.12,6.43])box('t67-aqua-white-transom',-2.67,y,F+.24,5.30,.075,.10,white,P);
 function balcony(x,y,w,diag=false){box('t67-dark-window-recess',x,y+.45,F+.13,w,2.12,.10,'#585753',P);box('t67-balcony-sill',x,y+.21,F+.65,w+.13,.19,1.24,tile,P);
  for(let j=0;j<=12;j++)box('t67-balcony-guard',x-w/2+j*w/12,y+.47,F+1.28,.043,1.62,.06,metal,P);
  for(let j=0;j<3;j++)box('t67-balcony-horizontal',x,y+.46+j*.79,F+1.30,w,.043,.06,metal,P);
  if(diag)for(let j=0;j<9;j++){const xx=x-w/2+j*w/9;rod('t67-diagonal-cage',[xx,y+.48,F+1.31],[xx+w/9,y+2.04,F+1.31],.024,metal,P);rod('t67-diagonal-cage',[xx+w/9,y+.48,F+1.31],[xx,y+2.04,F+1.31],.024,metal,P)}
 }
 balcony(2.81,3.73,5.43,true);balcony(-2.67,6.94,5.33,false);balcony(2.81,6.94,5.43,true);balcony(-2.67,10.03,5.33,true);balcony(2.81,10.03,5.43,false);
 box('t67-top-brown-rain-cover',-2.67,H-.25,F+.65,5.4,.10,1.30,'#92765d',P);
 const Q=group('t67-public-hall-facade');
 for(const x of [-5.87,0,5.87])box('t67-white-arcade-pier',x,0,F+.20,.56,3.31,.56,white,Q);
 box('t67-arcade-canopy',0,3.06,F-.03,12.0,.29,1.7,'#5a5c54',Q);
 for(let j=0;j<25;j++)box('t67-ceiling-narrow-strip',-5.72+j*.48,3.10,F-.06,.05,.05,1.7,'#303632',Q);
 box('t67-left-shared-silver-door',-4.86,.05,F-.65,1.32,2.62,.12,metal,Q);for(let y of [.12,2.77])box('t67-small-door-frame',-4.86,y,F-.57,1.32,.07,.07,dark,Q);
 const sh=group('t67-silver-shutter',Q);sh.position.x=-2.39;box('t67-shutter-silver',0,.07,F-.66,3.55,2.68,.18,metal,sh);
 for(let i=0;i<28;i++){box('t67-shutter-rib',0,.10+i*.093,F-.54,3.55,.019,.025,'#888f8c',sh);if(i>16&&i<23)for(let j=0;j<8;j++)box('t67-shutter-vent',-1.5+j*.43,.10+i*.093,F-.51,.21,.033,.015,dark,sh);}
 const E=group('t67-right-glass-entry',Q);E.position.x=3.10;box('t67-glass-door-wall',0,.13,F-.68,5.15,2.62,.16,'#657a77',E);for(let j=0;j<5;j++)box('t67-aluminium-door-mullion',-2.46+j*1.23,.13,F-.57,.07,2.62,.09,white,E);
 box('t67-glass-door-handle',.06,1.06,F-.50,.07,.57,.09,metal,E);
 const S=group('t67-hall-signs');box('t67-left-white-horizontal-sign',-2.80,3.20,F+.39,6.18,.89,.29,white,S);words('t67-main-name','台北市召會第六十七會所',-2.80,3.64,F+.56,5.98,.76,red,S);
 box('t67-right-beige-horizontal-sign',3.08,3.20,F+.39,5.55,.89,.29,'#e2d7aa',S);words('t67-horizontal-scripture','神愛世人 耶穌是主',3.08,3.64,F+.56,5.38,.76,red,S);
 const N=group('t67-center-projecting-name',S);N.position.set(.02,4.10,F+1.85);box('t67-middle-white-blade',0,0,0,.34,3.25,.85,white,N);box('t67-middle-red-bottom',0,0,0,.35,.73,.86,red,N);
 for(const [x,r] of [[-.19,-Math.PI/2],[.19,Math.PI/2]]){words('t67-middle-name','台北市召會',x,1.99,0,.76,2.38,red,N,true,r);words('t67-middle-number','第六十七會所',x,.35,0,.77,.61,white,N,false,r)}
 box('t67-central-blade-support',.02,5.6,F+.72,.13,.16,1.43,brown,S);
 const G=group('t67-right-four-panel-scripture',S);G.position.set(5.68,4.17,F+2.00);
 box('t67-right-panel-upper-support',5.68,7.72,F+.76,.15,.15,1.52,brown,S);box('t67-right-panel-lower-support',5.68,4.52,F+.76,.15,.15,1.52,brown,S);
 const west=group('t67-west-stacked-scripture',G);west.userData.text='耶穌是主';const east=group('t67-east-stacked-scripture',G);east.userData.text='神愛世人';
 for(let j=0;j<4;j++){const y=(3-j)*1.02;box('t67-separate-white-square-panel',0,y,0,.36,.93,1.08,white,G);
  words('t67-west-square-letter','耶穌是主'[j],-.20,y+.465,0,.98,.86,red,west,false,-Math.PI/2);
  words('t67-east-square-letter','神愛世人'[j],.20,y+.465,0,.98,.86,red,east,false,Math.PI/2);
 }
 box('t67-black-unreadable-electronic-strip',0,-.30,0,.37,.24,1.13,'#262829',G);
 const P1=group('t67-left-pillar-plate',S);box('t67-left-white-small-plate',-5.87,.79,F+.57,.30,1.63,.16,white,P1);words('t67-left-pillar-scripture','耶穌是主',-5.87,1.60,F+.66,.26,1.50,red,P1,true);
 const P2=group('t67-right-pillar-plate',S);box('t67-right-white-small-plate',5.84,.81,F+.57,.30,1.63,.16,white,P2);words('t67-right-pillar-scripture','神愛世人',5.84,1.62,F+.66,.26,1.50,red,P2,true);
 const R=group('t67-neighbor-restaurant',s);R.userData.isHall=false;if(context){box('t67-restaurant-independent-neighbor',8.65,0,-.5,5.0,12.8,15.0,tile,R);box('t67-neighbor-white-commercial-sign',8.65,2.80,F+.12,4.92,1.05,.21,white,R);words('t67-neighbor-business-name','小尚品',8.65,3.30,F+.24,4.1,.73,dark,R);box('t67-neighbor-red-door',7.1,.08,F-.58,1.35,2.55,.12,'#8c4139',R);box('t67-neighbor-business-glass',9.14,.08,F-.58,2.60,2.55,.12,glass,R)}
 const C=group('t67-public-sidewalk');C.userData.isHall=false;if(context){box('t67-sidewalk-gray',0,-.12,F+1.50,12.1,.12,3.0,'#9c9d96',C);for(let j=0;j<22;j++)for(let k=0;k<5;k++)box('t67-sidewalk-checker',-5.78+j*.53,.002,F+.65+k*.51,.51,.015,.49,(j+k)%2?'#b3b7b5':'#767f83',C)}
 return {s}
}
