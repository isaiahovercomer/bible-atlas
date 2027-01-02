import * as T from '../vendor/three/three.module.min.js';
// Taipei 47 Ji Qing shared 12F host; no verified church exterior sign.
export function taipeiFortyseven(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const R=s,W=28,D=21,F=D/2,H=36.8,iv='#d8ddd8',sill='#b8bdb8',al='#a8ada7';
s.userData={sharedHost:true,publicFrontageVerified:true,hallFloor:3,registeredFloors:12,registeredBasements:1,unitVerified:false,publicEntranceVerified:false,visibleLevels:12,roofSatelliteVerified:true,roofSurveyed:false,footprintSurveyed:false,noVerifiedChurchSign:true,streetDate:'2025-04 / 2025-02'};
const P=group('t47-shared-jiqing-host',R);P.userData.isHall=false;
const tile47=new Map();function wall(n,x,y,z,w,h,d,p=P){let o=box(n,x,y,z,w,h,d,iv,p);if(typeof document!=='undefined'){let k=w+'_'+h;if(!tile47.has(k)){const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle='#b4bab4';g.fillRect(0,0,256,256);for(let i=0;i<16;i++)for(let j=0;j<40;j++){g.fillStyle=['#d8dbd5','#d2d7d0','#dfe1dc','#d5dad5'][(i*3+j)%4];g.fillRect(i*16+.4,j*6.4+.35,15.15,5.65)}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(.5,w/3.2),Math.max(.5,h/3.2));tile47.set(k,new T.MeshStandardMaterial({map:tx,roughness:.87}))}o.material=tile47.get(k)}return o}
wall('t47-twelve-storey-host',0,3.55,0,W,H-3.55,D);box('t47-ground-recessed-mass',0,0,-.42,W-1.2,3.55,D-1.8,'#7d8178',P);
const West=group('t47-chongqing-road-front',R);West.position.z=F-.05;
const North=group('t47-ningbo-street-side',R);North.position.x=-W/2+.05;North.rotation.y=-Math.PI/2;
function windowstrip(n,p,x,y,w,h,c,div){const q=group(n,p);for(let j=0;j<div;j++){let xx=x-w/2+(j+.5)*w/div;box('t47-silver-window-frame',xx,y,0,w/div-.04,h,.12,al,q);box('t47-window-panel',xx,y+.08,.069,w/div-.16,h-.16,.025,j%4===0?'#677771':j%4===1?'#abc2ba':c,q)}box('t47-window-sill',x,y-.12,.12,w+.16,.13,.28,sill,q);return q}
function facade(p,w,side){let main=group('t47-upper-shared-facade',p);
 for(let i=0;i<=3;i++){let x=-w/2+.55+(w-1.10)*i/3;wall('t47-white-vertical-pier',x,3.55,.11,.65,H-3.65,.33,main)}
 for(let lev=2;lev<=12;lev++){const y=3.55+(lev-2)*3.01;
  wall('t47-horizontal-band',0,y,.12,w,.38,.36,main);
  for(let i=0;i<3;i++){let bw=(w-1.1)/3,xx=-w/2+.55+(i+.5)*bw;let width=bw-.74;
   let c=lev===3&&side?'#64a6a4':lev<=3?'#7c9290':'#7e9692';
   windowstrip(lev===3?'t47-third-floor-public-windows':'t47-silver-window-band',main,xx,y+.66,width,lev<=3?1.45:1.42,c,Math.max(4,Math.round(width/.78)));
   if(lev>=4){let type=(lev+i*3+(side?2:0))%6;
    if(type<3){box('t47-protruding-balcony-slab',xx,y+.42,.40,width,.21,.75,'#a4a89d',main);box('t47-balcony-edge',xx,y+.63,.68,width,.62,.15,'#c0c1b7',main);for(let j=0;j<Math.ceil(width/.52);j++)box('t47-silver-rail',xx-width/2+.1+j*.52,y+1.25,.7,.034,.31,.05,'#808681',main);box('t47-balcony-upper-rail',xx,y+1.55,.70,width,.044,.053,'#838881',main)}
    if(type===3||type===4){let cx=xx+width*.18;box('t47-iron-cage-base',cx,y+.55,.52,width*.55,.13,.7,'#a2a99f',main);for(let j=0;j<12;j++)box('t47-cage-bar',cx-width*.26+j*width*.047,y+.61,.85,.03,1.45,.04,'#929b93',main);for(let j=0;j<5;j++)box('t47-crossbar',cx,y+.65+j*.32,.86,width*.54,.032,.038,'#929b93',main);box('t47-dark-rain-shade',cx,y+2.11,.40,width*.6,.12,.84,type===3?'#606e66':'#568b79',main)}
    if(type%2===0){let ax=xx-width*.36;box('t47-a-c-unit',ax,y+.40,.39,.75,.65,.49,'#c3c7c1',main);for(let k=0;k<6;k++)box('t47-a-c-grille',ax,y+.47+k*.09,.65,.53,.026,.026,'#969e91',main)}
   }
  }
 }
}
facade(West,W,false);facade(North,D,true);
function arcade(p,w){let g=group('t47-public-arcade',p);for(let i=0;i<=4;i++)wall('t47-white-arcade-pier',-w/2+.30+(w-.6)*i/4,0,.55,.58,3.4,.6,g);box('t47-gray-overhead-beam',0,3.10,.4,w,.45,.8,'#bdbfb2',g);box('t47-arcade-pavement',0,-.13,.68,w,.13,3.05,'#a6a9a0',g);return g}
arcade(West,W);arcade(North,D);
function shop(p,n,x,w,bg,txt,ink,shutter=false){let q=group(n,p);q.userData.isHall=false;box('t47-storefront-back',x,0,-.54,w,3.07,.16,'#565c55',q);if(shutter){box('t47-closed-shutter',x,.05,.03,w-.15,2.51,.14,'#91938a',q);for(let i=0;i<26;i++)box('t47-shutter-slat',x,.12+i*.092,.112,w-.17,.026,.018,'#696f65',q)}else{windowstrip('t47-shop-window',q,x,.11,w-.12,2.20,'#59635b',Math.max(3,Math.round(w/.8)));box('t47-recessed-shop-door',x+.13*w-.32,.03,.12,.82,2.12,.06,'#555c50',q)}
 if(bg){box('t47-commercial-sign-board',x,2.54,.80,w,.69,.16,bg,q);if(txt)letters(n+'-text',txt,x,2.88,.9,w*.93,.56,ink,q)}
 return q}
const Y=shop(West,'t47-west-wanxiang-commercial',-10.35,7.0,'#e4b62e','萬香 台式烤鴨','#b74441');box('t47-yellow-red-sign-bottom',-10.35,2.54,.92,7.0,.12,.045,'#b64b44',Y);box('t47-yellow-shop-pier',-12.8,0,.48,.52,2.56,.38,'#c4a233',Y);
shop(West,'t47-red-chicken-commercial',-3.7,5.88,'#aa473f','美式炸雞','#f2e5d7');
shop(West,'t47-gray-shop-shutter',2.1,5.25,null,null,null,true);
const E=shop(West,'t47-appliance-commercial',9.30,7.5,'#b34379','精修大同電器','#e8d151');
const C=shop(North,'t47-north-wanxiang-commercial',7.3,6.1,'#e5b72c','萬香','#b74541');box('t47-yellow-red-sign-side-bottom',7.3,2.54,.92,6.1,.12,.04,'#b54b44',C);
shop(North,'t47-north-breakfast-commercial',1.9,4.45,'#40836b','麥味登','#f0f1e9');
shop(North,'t47-north-orange-commercial',-2.9,4.0,'#cd8750',null,null);
shop(North,'t47-north-motorcycle-commercial',-7.75,4.9,'#b34b45','SYM','#eee7dc');
const Roof=group('t47-roof-public-context',R);Roof.userData.isHall=false;box('t47-roof-flat-gray',0,H-.06,0,W,.20,D,'#999d92',Roof);for(let x of [-W/2+.12,W/2-.12])box('t47-roof-side-low-parapet',x,H+.14,0,.24,.65,D,'#c3c6ba',Roof);for(let z of [-F+.12,F-.12])box('t47-roof-front-low-parapet',0,H+.14,z,W,.65,.24,'#c3c6ba',Roof);
box('t47-roof-approximate-service-block',5.8,H+.14,-3.0,5.8,2.0,6.4,'#b8b9ac',Roof);const canopy=new T.Mesh(new T.ConeGeometry(2.65,1.02,6),mat('#a06f58'));canopy.name='t47-satellite-reddish-polygon-roof';canopy.position.set(7.7,H+1.19,4.3);Roof.add(canopy);for(let j=0;j<7;j++)box('t47-roof-low-planting',-7+j*2.4,H+.21,6.6,.85,.35,.9,'#7c8a69',Roof);
const N=group('t47-neighbor-context',R);N.userData.isHall=false;if(context){box('t47-south-neighbor-separated',19.3,0,-.2,9.0,14,19,'#c4c6be',N);box('t47-east-neighbor-separated',4.8,0,-16.5,17,17.5,10,'#bdbfb8',N)}N.visible=false;
const Trees=group('t47-street-trees',R);Trees.userData.isHall=false;if(context)for(let x of [-9.6,0,10.6]){rod('t47-street-tree-trunk',[x,0,F+2.45],[x+.4,4.1,F+2.43],.20,'#766e58',Trees);let t=new T.Mesh(new T.IcosahedronGeometry(2.03,1),mat('#6d865d'));t.scale.set(1.12,.85,.92);t.position.set(x+.42,4.8,F+2.45);Trees.add(t)}Trees.visible=false;
return {s}}