import * as T from '../vendor/three/three.module.min.js';
// New Taipei 43 Siyuan freestanding four-face sign and independent corner hall, April 2025 street and April 2024 photo.
export function newtaipeiSiyuan(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=15.8,D=32.5,F=D/2,H=10.2,tan='#c5bba2',salmon='#ad7776',greyblue='#53616a',gwindow='#667779',fence='#648074',signInk='#aa3533',signBG='#d5dce6';
s.userData={publicFrontageVerified:true,visibleLevels:3,registeredFloors:null,roofSatelliteVerified:true,footprintSurveyed:false,independentHallAccordingTo2017Survey:true,interiorVerified:false,streetDate:'2025-04',photoDate:'2024-04'};
const R=group('nt43-site');R.position.z=context?0:-14.1;R.position.x=context?0:0.8;
const B=group('nt43-hall-main',R);
function tiled(n,x,y,z,w,h,d,col,p=B){const o=box(n,x,y,z,w,h,d,col,p);if(typeof document!=='undefined'){let k='nt43'+col+w+'x'+h+'x'+d;if(!tiles.has(k)){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=col===salmon?'#92686a':'#9b927f';g.fillRect(0,0,256,256);const cs=col===salmon?['#b78682','#b27d79','#aa7575']:['#c6bca4','#c1b59e','#beb49e'];for(let i=0;i<32;i++)for(let j=0;j<32;j++){g.fillStyle=cs[(i+3*j)%3];g.fillRect(i*8+.35,j*8+.35,7.3,7.3)}const tt=new T.CanvasTexture(cv);tt.colorSpace=T.SRGBColorSpace;tt.wrapS=tt.wrapT=T.RepeatWrapping;tt.repeat.set(Math.max(1,Math.max(w,d)/3),Math.max(1,h/3));tiles.set(k,new T.MeshStandardMaterial({map:tt,roughness:.89}));}o.material=tiles.get(k)}return o}
function windows(n,x,y,z,w,h,p=B,cols=3,rows=2){let g=group(n,p);box('nt43-window-recess',x,y,z,w+.13,h+.11,.12,greyblue,g);box('nt43-window-dark-glass',x,y+.05,z+.074,w,h,.035,gwindow,g);for(let i=0;i<=cols;i++)box('nt43-gray-window-mullions',x-w/2+i*w/cols,y+.05,z+.105,.074,h,.065,'#848b83',g);for(let i=0;i<=rows;i++)box('nt43-gray-window-bars',x,y+.05+h*i/rows,z+.11,w,.063,.058,'#848b83',g);for(let xx of [x-w/2,x+w/2])tiled('nt43-cream-window-reveal',xx,y-.03,z-.015,.13,h+.20,.19,tan,g);return g}
function ac(n,x,y,z,p=B){let g=group(n,p);box('nt43-AC-body',x,y,z,.91,.67,.64,'#a9aaa5',g);box('nt43-AC-front',x,y+.04,z+.33,.86,.58,.05,'#c4c7bf',g);let fan=new T.Mesh(new T.TorusGeometry(.234,.025,7,20),mat('#686f69'));fan.position.set(x,y+.33,z+.37);g.add(fan);for(let j=0;j<7;j++)box('nt43-AC-grid',x-.22+j*.073,y+.12,z+.386,.025,.43,.025,'#8b9690',g);return g}
tiled('nt43-rear-ground-mass',0,0,-1.35,W,3.42,D-2.7,tan);
tiled('nt43-upper-main-mass',0,3.42,0,W,H-3.42,D,tan);
const front=group('nt43-front-upper',B);
for(let y of [3.46,6.70]){tiled('nt43-salmon-facade-belt',0,y,F+.12,W,1.08,.29,salmon,front);box('nt43-dark-blue-drip-edge',0,y-.12,F+.17,W+.36,.14,.38,greyblue,front)}
for(let i=0;i<4;i++){let x=-5.95+i*3.98;windows('nt43-front-second-storey-window',x,4.59,F+.015,3.21,1.88,front,3,2);windows('nt43-front-third-storey-window',x,7.86,F+.015,2.32,1.66,front,2,2);if(i===2)ac('nt43-front-air-conditioner',x+1.3,5.07,F+.28,front)}
tiled('nt43-front-pink-roof-parapet',0,H-.25,F+.08,W,1.01,.35,salmon,front);box('nt43-front-dark-roof-cornice',0,H-.40,F+.16,W+.49,.19,.42,greyblue,front);
const A=group('nt43-front-arcade',R);
tiled('nt43-arcade-ceiling',0,3.16,F-1.15,W+.20,.30,2.67,tan,A);
for(let x of [-7.6,-3.8,0,3.8,7.6])tiled('nt43-cream-square-arcade-column',x,0,F-.15,.60,3.24,.62,tan,A);
tiled('nt43-tile-arcade-floor',0,-.12,F-1.3,W,.13,2.75,'#b7b1a0',A);
const Z=F-2.65;
box('nt43-left-dark-entrance',-5.83,.03,Z+.03,2.50,2.91,.13,'#3c4946',A);
box('nt43-left-metal-grid-opening',-2.8,.03,Z+.05,1.68,2.83,.12,'#48534d',A);
for(let i=0;i<12;i++)box('nt43-left-grid-horizontal',-2.8,.12+i*.218,Z+.125,1.68,.035,.04,'#71766e',A);
const E=group('nt43-recessed-stairs',A);box('nt43-stair-dark-door',3.46,.18,Z+.07,1.65,2.87,.14,'#414c47',E);
for(let j=0;j<8;j++)tiled('nt43-step-to-recessed-entry',3.45,0,Z+.94-j*.115,1.54,.085*(j+1),.15,'#a9a69f',E);
for(let i=0;i<12;i++)box('nt43-stair-entrance-grid',3.46,.41+i*.20,Z+.17,1.52,.042,.037,'#737d74',E);
for(let x of [2.62,4.34])tiled('nt43-recessed-cream-door-jamb',x,0,Z+.17,.18,3.02,.24,tan,E);
box('nt43-entry-small-white-plate',4.75,1.18,Z+.16,.31,1.25,.06,signBG,E);letters('nt43-entry-small-sign','新北市召會',4.75,1.80,Z+.196,.21,1.10,signInk,E,true);letters('nt43-entry-number','43',4.75,1.24,Z+.196,.23,.105,signInk,E);
let adr=group('nt43-door-address',A);box('nt43-green-white-address-board',3.8,1.61,F+.173,.38,.43,.052,'#e8eae0',adr);box('nt43-green-address-top',3.8,1.91,F+.21,.37,.13,.025,'#72998f',adr);letters('nt43-address-75','75',3.8,1.76,F+.226,.33,.22,'#26664b',adr);box('nt43-blue-info-above-address',3.8,2.07,F+.179,.38,.22,.05,'#78a4b6',adr);
for(let x of [-6.2,-4.8,-2.2,-.75,1.35,2.53,4.92,6.34]){let y=.38,z=F+.58;rod('nt43-silver-U-blocker',[x-.44,0,z],[x-.44,y-.08,z],.035,'#8c9491',A);rod('nt43-silver-U-blocker',[x+.44,0,z],[x+.44,y-.08,z],.035,'#8c9491',A);rod('nt43-silver-U-blocker',[x-.44,y-.08,z],[x-.29,y,z],.035,'#8c9491',A);rod('nt43-silver-U-blocker',[x-.29,y,z],[x+.29,y,z],.035,'#8c9491',A);rod('nt43-silver-U-blocker',[x+.29,y,z],[x+.44,y-.08,z],.035,'#8c9491',A)}
box('nt43-accessibility-blue-white-plate',-3.8,1.52,F+.177,.37,.50,.045,'#e2e6df',A);box('nt43-accessibility-blue-field',-3.8,1.72,F+.208,.30,.26,.02,'#4c83ad',A);letters('nt43-accessibility-symbol','♿',-3.8,1.85,F+.226,.26,.25,'#ffffff',A);
const N=group('nt43-north-wall',B);N.position.set(W/2+.045,0,0);N.rotation.y=Math.PI/2;
for(let y of [3.45,6.72]){tiled('nt43-north-salmon-belt',0,y,.045,D,1.08,.18,salmon,N);box('nt43-north-dark-eave',0,y-.12,.1,D+.21,.13,.37,greyblue,N)}
for(let i=0;i<8;i++){let x=-14.24+i*4.05;windows('nt43-north-second-window',x,4.59,.05,i===1?2.36:3.22,1.87,N,3,2);windows('nt43-north-third-window',x,7.86,.05,i===1?1.25:3.54,1.31,N,3,1);if(i!==1)ac('nt43-north-air-conditioner',x+1.06,7.10,.39,N);if(i%3===0)ac('nt43-north-second-air-conditioner',x+.95,4.77,.39,N)}
for(let i=0;i<3;i++){let x=-12+i*11.1;rod('nt43-gray-drain-pipe',[x,9.63,.25],[x,3.37,.25],.061,'#90958e',N);rod('nt43-gray-drain-pipe',[x,3.37,.25],[x+.45,3.25,.25],.061,'#90958e',N)}
const enc=group('nt43-side-green-grille',R),nx=W/2+2.22;box('nt43-side-yard-ground',W/2+1.08,-.13,0,2.35,.13,D,'#a9a6a0',enc);
const wall=group('nt43-side-concrete-wall',enc);
for(let i=0;i<9;i++){let z=F-4.00-i*3.17;box('nt43-gray-concrete-panel',nx,0,z,.19,1.42,3.14,'#898f88',wall);box('nt43-weathered-concrete-pier',nx+.014,0,z+1.56,.29,1.58,.22,'#a6a7a0',wall)}
box('nt43-concrete-cap',nx,1.42,-.43,.31,.14,D-3.3,'#a3a7a0',wall);
for(let i=0;i<146;i++){let z=F-2.44-i*.196;box('nt43-muted-green-vertical-grille',nx,1.55,z,.045,1.51,.041,fence,enc)}
for(let y of [1.54,2.34,3.0])box('nt43-north-green-horiz-rail',nx,y,-.52,.05,.067,D-3.1,fence,enc);
const canopy=group('nt43-long-green-shed-awning',enc);
for(let i=0;i<59;i++){let z=F-2.44-i*.48;let o=box('nt43-green-translucent-roof-sheet',W/2+1.12,3.06,z,2.44,.063,.51,'#749990',canopy);o.rotation.z=-.12}
for(let i=0;i<9;i++)rod('nt43-awning-support',[W/2,3.23,F-2.45-i*3.42],[nx,2.99,F-2.45-i*3.42],.035,'#6d8178',canopy);
let door=group('nt43-side-silver-door',enc);door.userData.garageVerified=false;box('nt43-silver-side-door',W/2+1.11,.02,F-1.48,1.17,1.88,.13,'#a1a39c',door);for(let yy of [.17,1.65])box('nt43-side-door-seam',W/2+1.11,yy,F-1.40,1.11,.03,.025,'#858d86',door);box('nt43-side-door-handle',W/2+1.53,.87,F-1.38,.03,.17,.04,'#555e58',door);box('nt43-side-entry-gray-post',W/2+1.94,0,F-1.51,.25,1.93,.26,'#999e97',door);
const P=group('nt43-freestanding-signpost',R),PX=W/2+2.6,PZ=F+1.04;
rod('nt43-round-silver-pole',[PX,0,PZ],[PX,4.88,PZ],.14,'#a2a8a3',P);
box('nt43-four-face-sign-shell',PX,4.58,PZ,1.28,4.20,1.23,'#b8c0c5',P);
for(let [name,rot,txt,sub] of [['east',0,'神愛世人',true],['west',Math.PI,'耶穌是主',true],['north',Math.PI/2,'新北市召會',false],['south',-Math.PI/2,'新北市召會',false]]){let q=group('nt43-corner-face-'+name,P);q.position.set(PX,4.58,PZ);q.rotation.y=rot;const a=(name==='east'||name==='west')?.63:.656;box('nt43-sign-pale-blue-white-field',0,.025,a,1.19,4.15,.025,signBG,q);letters('nt43-corner-'+name,txt,0,sub?2.43:2.10,a+.018,.99,sub?3.22:3.84,signInk,q,true);if(sub){const g=group('nt43-corner-'+name+'-subtitle',q);g.userData.text='新北市召會第四十三會所';letters('nt43-corner-'+name+'-subline1','新北市召會',0,.52,a+.02,1.02,.19,signInk,g);letters('nt43-corner-'+name+'-subline2','第四十三會所',0,.27,a+.02,1.10,.19,signInk,g)}}
const roof=group('nt43-green-sloped-roof',B);
for(let side of [-1,1]){let o=box('nt43-pale-green-roof-panel',side*W*.245,H+.31,-1.72,W*.50,.13,D-3.58,'#adbd9b',roof);o.rotation.z=side*-.07;for(let i=0;i<16;i++){let z=F-3.7-i*1.70;let rib=box('nt43-roof-sheet-seam',side*W*.245,H+.40,z,W*.50,.03,.043,'#98aa90',roof);rib.rotation.z=side*-.07}}
box('nt43-roof-ridge',0,H+.60,-1.72,.17,.12,D-3.58,'#8fa38c',roof);for(let i=0;i<5;i++)box('nt43-roof-vent-cap',0,H+.69,9.4-i*5.2,.58,.47,.62,'#929f89',roof);
box('nt43-pale-roof-repair-panel',-W*.22,H+.43,-4.7,W*.39,.045,9.0,'#cfcdb2',roof);
box('nt43-front-roof-service-deck',0,H-.06,F-1.44,W,.16,2.91,'#969b93',roof);
for(let x of [-4.7,4.7]){let o=new T.Mesh(new T.CylinderGeometry(.72,.72,.90,24),mat('#a5aca4'));o.name='nt43-roof-tank';o.position.set(x,H+.53,F-1.55);roof.add(o)}
const C=group('nt43-separate-context',R);C.userData.isHall=false;C.visible=context;
box('nt43-side-pavement',W/2+2.62,-.14,0,1.04,.12,D+1.0,'#aea79c',C);box('nt43-front-pavement',0,-.15,F+.98,W+6.2,.12,2.85,'#a9a89e',C);box('nt43-east-road',0,-.25,F+5.7,W+22,.14,7.4,'#8e918e',C);box('nt43-north-road',W/2+6.3,-.25,0,6.6,.14,D+9,'#8c908b',C);
return {s,w:W,d:D,h:H+1.15,footprint:[W,D]};
}
