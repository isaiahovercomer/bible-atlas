import * as T from '../vendor/three/three.module.min.js';
// Taipei 32/57 shared Xikou Lane 1, public four-number 2025 plaque, 96/97 current separate address.
export function taipeiThirtytwo(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}






const W=10.6,D=15.2,F=D/2,H=3.3,creamWhite='#deddd0',roofGray='#c9cccc',redInk='#b03932',metalGray='#7d807a',paleGreen='#97aba0',darkMetal='#555852';
s.userData={publicFrontageVerified:true,coLocatedHalls:[32,57],observedSignNumbers:[32,57,96,97],visibleLevels:1,registeredFloors:null,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-01'};
const E=group('t32-public-hall');E.userData.interiorVerified=false;box('t32-ground-foundation',0,-.15,0,W+.10,.16,D+.22,'#9c9f97',E);box('t32-gate-courtyard-ground',3.22,-.10,F-1.0,4.05,.15,2.20,'#a4a69e',E);
function blockwall(n,x,y,z,w,h,d,p=E){let o=box(n,x,y,z,w,h,d,creamWhite,p);if(typeof document!=='undefined'){let key='t32white'+w+'_'+h+'_'+d;if(!tiles.has(key)){const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#c1c2b7';g.fillRect(0,0,256,256);for(let j=0;j<12;j++)for(let i=-1;i<8;i++){g.fillStyle=['#dfdfd4','#d9dbce','#d6d8cc'][(i+1+j)%3];g.fillRect((i+(j%2)*.5)*32+.65,j*256/12+.5,30.8,256/12-1.0)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(.45,Math.max(w,d)/2.6),Math.max(.45,h/2.6));tiles.set(key,new T.MeshStandardMaterial({map:tx,roughness:.95}));}o.material=tiles.get(key)}return o}
// Single visible low building, front gate offset towards the lane corner; upper adjacent apartments are context only.
blockwall('t32-single-storey-mass',-.8,0,-1.63,9.0,H,D-3.25,E);
let gable=group('t32-main-gabled-roof',E);gable.userData.approximateExtent=true;
const rw=9.2,rd=D-2.9,rz=-1.67,rh=1.28;
let shape=new T.Shape();shape.moveTo(-rw/2,0);shape.lineTo(rw/2,0);shape.lineTo(0,rh);shape.closePath();
let gm=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:rd-.15,bevelEnabled:false}),mat(creamWhite));gm.name='t32-white-gable-end';gm.position.set(-.8,H,rz-rd/2+.075);gable.add(gm);
for(let j of [-1,1]){let panel=box('t32-gray-gabled-roof-panel',-.8+j*rw/4,H+rh/2,rz,Math.hypot(rw/2,rh)+.12,.13,rd,roofGray,gable);panel.rotation.z=-j*Math.atan(rh/(rw/2));for(let i=0;i<24;i++){let xx=-.8+j*(.11+i*.18);if(Math.abs(xx+.8)>=rw/2)continue;let y=H+rh*(1-Math.abs(xx+.8)/(rw/2));box('t32-roof-corrugation',xx,y+.10,rz,.032,.035,rd,'#adb5b3',gable)}}
box('t32-ridge-capping',-.8,H+rh+.06,rz,.20,.11,rd,'#adb6b3',gable);
let gate=group('t32-grey-patterned-double-doors',E),X=3.35,Z=F+.02;
blockwall('t32-gate-left-pillar',1.45,0,Z,.37,2.54,.33,gate);blockwall('t32-gate-right-pillar',4.96,0,Z,.38,2.54,.34,gate);
box('t32-gate-dark-recess',X,0,Z-.09,3.15,2.43,.10,'#575c58',gate);
for(let [i,x] of [X-.77,X+.77].entries()){box('t32-metal-leaf',x,.06,Z+.02,1.48,2.33,.08,'#767971',gate);for(let y=.18;y<2.25;y+=.13)for(let xx=x-.65;xx<x+.65;xx+=.13)box('t32-door-perforation',xx,y,Z+.067,.047,.042,.008,'#4d514b',gate);for(let xx of [x-.74,x+.74])box('t32-door-rim',xx,.05,Z+.085,.065,2.36,.05,'#686c66',gate);rod('t32-metal-pull',[x+(i===0?.56:-.56),.89,Z+.13],[x+(i===0?.56:-.56),1.39,Z+.13],.022,'#c1c1b4',gate)}
box('t32-door-threshold',X,0,Z+.20,3.19,.11,.42,'#a0a49a',gate);
blockwall('t32-white-gate-lintel',X,2.44,Z+.05,3.91,.22,.45,gate);
let sign=group('t32-observed-2025-sign',E);sign.userData.currentOrganizationNamesVerified=false;
box('t32-white-sign-shell',X,2.67,Z+.10,3.97,.79,.16,'#dcdedc',sign);box('t32-white-sign-field',X,2.70,Z+.19,3.88,.74,.025,'#eeeef0',sign);
letters('t32-sign-name','台北市召會第',X-.79,3.08,Z+.212,2.10,.46,redInk,sign);
let nums=group('t32-sign-four-numbers',sign);nums.userData.text='32/57/96/97';for(let [i,n] of ['32','57','96','97'].entries())letters('t32-number-'+n,n,X+.38,3.31-i*.154,Z+.214,.30,.148,redInk,nums);
letters('t32-sign-suffix','聚會所',X+1.10,3.08,Z+.212,1.23,.51,redInk,sign);rod('t32-rear-sign-brace',[4.98,3.39,Z-.01],[4.95,2.67,Z-.48],.027,'#6c756c',E);
box('t32-green-white-address',4.93,1.8,Z+.202,.29,.18,.035,'#cbdccf',gate);box('t32-address-header',4.93,1.94,Z+.224,.29,.045,.014,'#4f8a69',gate);
letters('t32-address-three','3',4.93,1.87,Z+.228,.23,.12,'#407a58',gate);
// North/right wall along Xikou Lane 1: cream low blockwork, bent black fence, green awning, chain mesh and rear galvanized panels.
let S=group('t32-north-lane-side',E);S.position.set(W/2,0,0);S.rotation.y=Math.PI/2;
let low=group('t32-side-cream-block-wall',S);blockwall('t32-long-white-low-wall',0,0,.01,D,1.52,.20,low);blockwall('t32-wall-cap',0,1.5,.04,D,.12,.35,low);
box('t32-green-street-plaque',-F+1.19,1.02,.20,1.02,.49,.04,'#3c816d',S);let lane=group('t32-lane-sign',S);lane.userData.text='溪口街1巷';letters('t32-lane-top','溪 口 街',-F+1.19,1.36,.226,.85,.16,'#dfebe1',lane);letters('t32-lane-one','1巷',-F+1.39,1.17,.226,.51,.23,'#dfebe1',lane);letters('t32-lane-en','Lane 1  Xikou St.',-F+1.19,1.08,.226,.81,.095,'#dfebe1',lane);
const A=group('t32-right-green-canopy',S);
let can=box('t32-green-translucent-awning',-F+2.48,2.91,-.80,4.70,.09,1.77,'#8bae99',A);can.rotation.x=.10;
box('t32-steel-front-eave',-F+2.48,3.04,.10,4.75,.18,.22,'#adb5b2',A);
for(let x of [-F+.24,-F+2.54,-F+4.66])box('t32-canopy-post',x,1.57,.06,.075,1.40,.075,'#7e8a80',A);
let fence=group('t32-bent-fence',S);
for(let i=0;i<15;i++){let x=-F+.23+i*.31;rod('t32-fence-vertical',[x,1.61,.19],[x,2.45,.19],.019,'#5d5b53',fence);rod('t32-fence-bent-top',[x,2.45,.19],[x,2.77,-.09],.019,'#5d5b53',fence)}
for(let y of [1.80,2.06,2.33,2.58])rod('t32-fence-wire',[-F+.1,y,.20],[-F+4.70,y,.20],.008,'#69645b',fence);
box('t32-green-side-wall-inner',-F+2.52,1.62,-1.36,4.45,1.26,.08,'#abc1b0',A);
let mesh=group('t32-long-mesh-screen',S);const length=7.25,center=-F+4.94+length/2;
box('t32-mesh-behind-gray-wall',center,1.63,-.16,length,1.47,.04,'#a2a29a',mesh);box('t32-gray-long-eave',center,3.15,.04,length+.04,.21,.24,'#aeb2ab',mesh);
for(let i=0;i<5;i++)box('t32-mesh-white-steel-post',center-length/2+i*length/4,1.55,.09,.09,1.75,.08,'#a4ada4',mesh);
for(let i=0;i<88;i++){let x=center-length/2+i*.084;let limit=Math.min(1.50,center+length/2-x);if(limit>0)rod('t32-mesh-diagonal-up',[x,1.62,.123],[x+limit,1.62+limit,.123],.008,'#535951',mesh);let other=Math.min(1.50,x-(center-length/2));if(other>0)rod('t32-mesh-diagonal-down',[x,1.62,.124],[x-other,1.62+other,.124],.008,'#535951',mesh)}
for(let i=0;i<18;i++){let y=1.62+i*.085,x=center-length/2;let d=Math.min(1.50-(y-1.62),length);if(d>0){rod('t32-mesh-edge-diagonal',[x,y,.123],[x+d,y+d,.123],.008,'#535951',mesh);rod('t32-mesh-edge-diagonal',[center+length/2,y,.124],[center+length/2-d,y+d,.124],.008,'#535951',mesh)}}
let sideRoof=box('t32-side-low-lean-to-roof',center,3.19,-.73,length+.08,.09,1.58,'#c4c9c5',S);sideRoof.rotation.x=.14;
let rear=group('t32-rear-green-corrugated',S);let cx=F-1.37;
box('t32-rear-pale-green-panel',cx,1.63,.04,2.75,1.67,.07,paleGreen,rear);for(let i=0;i<19;i++)box('t32-rear-wave-rib',cx-1.35+i*.147,1.63,.10,.040,1.66,.046,'#a5b6ab',rear);
rod('t32-rear-white-drainpipe',[F-2.72,1.47,.22],[F-.04,1.47,.22],.045,'#e3e3d6',rear);
let C=group('t32-neighbor-context',s);C.visible=context;C.userData.isHall=false;
let B=group('t32-neighbor-blue-shutter',s);B.visible=context;B.userData.isHall=false;B.userData.ownershipVerified=false;
box('t32-left-adjoining-shed',-.95,0,F-1.32,4.74,2.78,3.1,'#788f82',B);box('t32-blue-shutter',-.95,.10,F+.26,4.66,2.42,.08,'#426f91',B);for(let i=0;i<24;i++)box('t32-blue-shutter-rib',-.95,.11+i*.10,F+.31,4.63,.025,.036,'#4c7896',B);box('t32-blue-shutter-header',-.95,2.53,F+.23,4.77,.35,.15,'#537d92',B);box('t32-neighbor-shed-roof',-.95,2.91,F-1.25,4.86,.08,3.25,'#9baea3',B);
box('t32-lane-front-ground',.6,-.12,F+2.52,W+6,.11,5.0,'#8c918d',C);box('t32-lane-side-ground',W/2+1.75,-.12,0,3.55,.11,D+4.32,'#898e89',C);let N=group('t32-adjacent-rough-masses',C);N.userData.isHall=false;N.visible=false;if(context){box('t32-rear-adjacent-mass',-1.0,0,-F-4.3,10.1,15.5,8.0,'#b0aea5',N);box('t32-opposite-neighbor',W/2+6.15,0,0,5.0,10.0,D,'#b3b3a7',N);}
let plants=group('t32-front-potted-plants',E);for(let [x,h] of [[1.55,1.03],[1.87,.82],[2.13,.58]]){box('t32-pot',x,0,F+.56,.32,.31,.33,'#8a7770',plants);rod('t32-plant-stem',[x,.30,F+.56],[x,.30+h,F+.54],.027,'#748b52',plants);for(let i=0;i<5;i++){let leaf=new T.Mesh(new T.SphereGeometry(.20,8,5),mat('#678748'));leaf.scale.set(1,.34,.75);leaf.position.set(x+Math.cos(i*2.4)*.24,.4+h*.68+Math.sin(i)*.19,F+.56+Math.sin(i*2.4)*.18);plants.add(leaf)}}
return {s,w:W+.5,d:D+.5,h:H+rh+.2,footprint:[W,D]};
}
