import * as T from '../vendor/three/three.module.min.js';
// Taipei 23: 2022 and 2025 street imagery, municipal 2R plus visible corrugated roof enclosure.
export function taipeiTwentythree(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='t23-main-name'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px DFKai-SB,Microsoft JhengHei,serif';g.fillText(t,cv.width/2,cv.height*.5,cv.width*.96)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}




const W=7.8,Dep=12.3,F=Dep/2,lv=2.85,H=2*lv,whiteWall='#e0dfd6',tileWhite='#deded4',creamWall='#c7c3ac',darkG='#485952',gray='#8e928b',redRoof='#9a534e',redInk='#b76861',board='#dedbd0';
s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,registeredFloors:2,visibleLevels:3};
const P=group('t23-shared-host');P.userData.isHall=false;
function tileBox(n,x,y,z,w,h,d,c,p=P){let o=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle='#b1b0a5';g.fillRect(0,0,256,256);for(let i=0;i<32;i++)for(let j=0;j<32;j++){g.fillStyle=['#dfded5','#d9d9d0','#d6d5ca','#e1e0d7'][(i*3+j*7)%4];g.fillRect(i*8+.4,j*8+.4,7.2,7.2)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(w/1.6,h/1.6);o.material=new T.MeshStandardMaterial({map:tx,roughness:.92})}return o}
function pane(n,x,y,z,w,h,p=P,div=3,col=darkG){box(n,x,y,z,w,h,.09,col,p);for(let i=0;i<=div;i++)box('t23-mullion',x-w/2+w*i/div,y,z+.06,.047,h,.045,'#b7c1bc',p);for(let yy of [y,y+h*.28,y+h-.04])box('t23-frame',x,yy,z+.06,w,.04,.045,'#c4c8bf',p);}
function corrug(n,x,y,z,w,d,c,p=P){let q=group(n,p);box('t23-roof-sheet',x,y,z,w,.10,d,c,q);for(let j=0;j<Math.ceil(w/.23);j++){let X=x-w/2+w*j/Math.ceil(w/.23);box('t23-roof-rib',X,y+.10,z,.035,.035,d,'#8b5149',q)}return q}
function acUnit(n,x,y,z,p=P,double=false){let h=double?1.40:.61,w=double?.77:.68;let q=group(n,p);q.position.set(x,y,z);box('t23-ac-case',0,0,0,w,h,.35,'#c5c6bc',q);for(let cy of double?[.37,1.03]:[.30]){let f=new T.Mesh(new T.TorusGeometry(double?.22:.18,.038,8,26),mat('#646b63'));f.position.set(0,cy,.190);q.add(f);let c=new T.Mesh(new T.CircleGeometry(.089,20),mat('#c9c9bf'));c.position.set(0,cy,.195);q.add(c);for(let k=0;k<8;k++){let a=k*Math.PI/4;rod('t23-fan-spoke',[0,cy,.198],[.18*Math.cos(a),cy+.18*Math.sin(a),.198],.011,'#7e8379',q)}}box('t23-ac-small-hood',0,h+.03,.02,w+.13,.045,.43,'#92968a',q);return q}
box('t23-lower-two-storey-core',0,0,0,W,H,Dep-.5,whiteWall,P);
box('t23-north-side-wall',W/2+.015,0,0,.10,H,Dep-.5,creamWall,P);
box('t23-roof-enclosure',0,H,-.6,W-.08,2.18,Dep-1.2,'#dadcd4',P);
box('t23-roof-front-raised-wing',0,H,2.99,W-.08,2.54,6.20,'#d7d9d3',P);
pane('t23-upper-front-glass',0,H+.67,F+.015,W-.34,1.53,P,7,'#a6b2b3');
let north=group('t23-north-side',P);north.position.set(W/2+.075,0,0);north.rotation.y=Math.PI/2;
pane('t23-north-roof-glass-raised',-2.6,H+.86,.025,5.45,1.40,north,4,'#9faeaf');pane('t23-north-roof-glass-lower',3.00,H+.70,.025,5.2,1.26,north,5,'#8d9b9d');
box('t23-north-raised-window-sill',-2.6,H+.52,.04,5.65,.35,.10,creamWall,north);
for(let x of [2.15,4.35]){pane('t23-north-second-windows',x,lv+.75,.025,1.18,1.15,north,2,'#575b55');box('t23-little-side-window-awning',x,lv+1.90,.19,1.38,.055,.43,'#a58b65',north);for(let j=0;j<6;j++)rod('t23-north-window-bars',[x-.49+j*.196,lv+.75,.093],[x-.49+j*.196,lv+1.90,.093],.018,'#8b9186',north)}
// Two double-fan outdoor units across the north-facing blank wall.
acUnit('t23-north-ac-double-1',-3.85,2.93,.24,north,true);acUnit('t23-north-ac-double-2',-2.94,2.93,.24,north,true);box('t23-north-ac-red-platform',-3.39,2.83,.30,2.05,.09,.64,'#99554a',north);
acUnit('t23-north-upper-ac',.37,lv+2.34,.22,north);acUnit('t23-north-back-ac',3.7,lv+.12,.24,north);
corrug('t23-north-red-eave',.04,2.46,.49,11.65,.90,redRoof,north);
corrug('t23-roof-red-cover',0,H+2.58,2.82,W+.16,6.16,redRoof,P);corrug('t23-roof-rear-cover',0,H+2.22,-3.0,W+.16,5.92,redRoof,P);
for(let i=0;i<13;i++){let X=-W/2+.12+i*(W-.24)/12;box('t23-upper-corrug-strip',X,H+2.23,F-.08,.035,.31,.055,'#a8aba0',P)}
// Front upper floor has small transom group left and continuous rectangular transoms right.
pane('t23-front-small-window',-2.25,lv+.82,F-.23,1.5,1.42,P,2,'#63736f');pane('t23-front-long-windows',1.20,lv+.64,F-.23,4.55,1.58,P,5,'#7a8883');
box('t23-front-white-upper-strip',0,H-.15,F-.04,W,.22,.50,whiteWall,P);
let canopy=group('t23-upper-awning',P);box('t23-white-upper-awning',1.0,lv+2.33,F+.36,5.8,.11,1.19,'#cfd1c4',canopy);for(let j=0;j<4;j++)rod('t23-awning-brace',[-1.72+j*1.77,lv+1.92,F-.08],[-1.72+j*1.77,lv+2.37,F+.88],.025,'#b1b5aa',canopy);
acUnit('t23-front-upper-ac',2.85,H+.29,F+.03,P);
const E=group('t23-verified-entry',s);const z=F+1.24;
tileBox('t23-left-gate-column',-3.57,0,z,.50,2.57,.40,tileWhite,E);tileBox('t23-right-address-column',.86,0,z,.54,2.57,.40,tileWhite,E);
let gate=group('t23-entry-double-gate',E);for(let k=0;k<2;k++){let X=-2.29+k*2.08;box('t23-silver-lower-gate',X,.05,z,2.07,1.15,.10,'#8f9491',gate);box('t23-gate-dark-opening',X,1.20,z-.025,2.07,1.10,.06,'#414b45',gate);for(let j=0;j<24;j++)rod('t23-fine-silver-gate-bars',[X-1+.087*j,1.22,z+.07],[X-1+.087*j,2.30,z+.07],.015,'#b9c0ba',gate);for(let yy of [1.21,1.72,2.31])box('t23-horizontal-gate-frame',X,yy,z+.075,2.08,.035,.045,'#b8bfb6',gate);box('t23-gate-outer-frame',X+1.02,.08,z+.09,.045,2.25,.05,'#b0b7ae',gate)}
tileBox('t23-entry-white-tile-overhang',-1.32,2.55,z,5.14,.39,.66,tileWhite,E);
box('t23-main-name-board',-1.32,2.95,z+.18,5.34,1.13,.20,board,E);for(let j=0;j<85;j++)box('t23-name-board-rib',-3.96+j*.062,2.98,z+.293,.008,1.06,.008,'#c7c7bc',E);letters('t23-main-name','台北市召會第23聚會所',-1.32,3.50,z+.31,5.22,.92,redInk,E);
box('t23-schedule-board',-2.29,1.33,z+.13,1.84,.82,.035,'#dedcb1',E);letters('t23-schedule-heading','台北市召會二十三會所',-2.29,2.01,z+.157,1.72,.19,'#51697e',E);for(let j=0;j<7;j++)box('t23-schedule-unreadable-lines',-2.62,1.43+j*.063,z+.155,.96-(j%2)*.14,.019,.01,'#82919a',E);letters('t23-schedule-note','公佈欄',-1.70,1.81,z+.158,.46,.13,'#51697e',E);
box('t23-address-plaque',.86,1.69,z+.213,.43,.32,.035,'#e5e9d9',E);box('t23-address-green-header',.86,1.91,z+.239,.42,.09,.016,'#578b62',E);letters('t23-address','14',.86,1.80,z+.244,.39,.19,'#528e66',E);
box('t23-bell',.88,1.15,z+.229,.13,.15,.055,'#6e756a',E);tileBox('t23-tiled-threshold',-1.3,-.01,z+.27,4.28,.13,.55,tileWhite,E);
const Y=group('t23-courtyard',s);tileBox('t23-courtyard-low-wall',2.56,0,z,2.81,1.08,.25,tileWhite,Y);tileBox('t23-courtyard-tile-cap',2.56,1.08,z,2.88,.085,.34,tileWhite,Y);
box('t23-black-door',2.45,.19,F-.26,.91,2.24,.045,'#252b2a',Y);box('t23-white-column',1.18,0,F-.18,.22,2.56,.38,'#e1dfd2',Y);
tileBox('t23-courtyard-floor',2.55,.07,F+.49,2.64,.11,2.15,tileWhite,Y);
let cy=group('t23-courtyard-canopy',Y);box('t23-front-courtyard-canopy',2.52,2.69,F+.52,2.90,.11,2.02,'#aeafa1',cy);box('t23-front-courtyard-canopy-dark-edge',2.52,2.67,F+1.56,2.89,.10,.12,'#758879',cy);for(let j=0;j<5;j++)rod('t23-courtyard-roof-beams',[1.25+j*.65,2.67,F-.50],[1.25+j*.65,2.67,F+1.56],.03,'#d3d5c9',cy);for(let X of [1.17,3.87])rod('t23-courtyard-canopy-post',[X,.12,F+1.48],[X,2.68,F+1.48],.05,'#bfc3b8',cy);
// North low white perimeter and brown vertical slats, side eave and corner projection.
let sideWall=group('t23-north-fence',s);sideWall.position.set(W/2+.54,0,0);sideWall.rotation.y=Math.PI/2;tileBox('t23-north-low-wall',-.23,0,0,12.48,1.08,.24,tileWhite,sideWall);box('t23-north-fence-cap',-.23,1.05,.01,12.52,.10,.34,'#c2c2b3',sideWall);let slat=group('t23-brown-slat-fence',sideWall);for(let j=0;j<82;j++)box('t23-brown-vertical-slat',-6.34+j*.15,1.13,.01,.07,.81,.08,['#766e58','#8a7b61','#887861'][j%3],slat);for(let y of [1.28,1.78])box('t23-slat-back-rail',-.23,y,-.035,12.4,.07,.065,'#6f6c57',slat);
// Distinct faces on the same projecting upright sign; north-facing and south-facing text.
let sign=group('t23-double-faced-projecting-sign',s);sign.userData.bothFacesVerified=true;let sx=3.68,sz=F+1.48,sy=4.55,bw=.82,bh=3.26;
box('t23-side-sign-case',sx,sy,sz,.16,bh,bw,board,sign);
let northText=letters('t23-north-scripture','耶穌是主',sx+.088,sy+bh*.57,sz,bw*.90,bh*.80,redInk,sign,true);northText.rotation.y=Math.PI/2;
let southText=letters('t23-south-scripture','神愛世人',sx-.088,sy+bh*.57,sz,bw*.90,bh*.80,redInk,sign,true);southText.rotation.y=-Math.PI/2;
for(let dir of [-1,1]){let a=letters('t23-small-name-line','台北市召會',sx+dir*.095,sy+.29,sz,bw*.90,.14,redInk,sign);a.rotation.y=dir*Math.PI/2;let b=letters('t23-small-number-line','23聚會所',sx+dir*.095,sy+.13,sz,bw*.90,.14,redInk,sign);b.rotation.y=dir*Math.PI/2}
for(let X of [sx-.16,sx+.16]){for(let y of [sy,sy+bh*.34,sy+bh*.67,sy+bh])rod('t23-sign-frame-horizontal',[X,y,F-.37],[X,y,sz-.40],.022,'#4d5149',sign);rod('t23-sign-frame-upright',[X,sy,F-.37],[X,sy+bh,F-.37],.024,'#4d5149',sign);for(let j=0;j<3;j++)rod('t23-sign-frame-diagonal',[X,sy+j*bh/3,F-.37],[X,sy+(j+1)*bh/3,sz-.41],.018,'#4d5149',sign)}
// Context tree left of entry and small planter near north entrance, conservative approximation.
const C=group('t23-neighbor-context',s);C.visible=context;function tree(x,z,h,r,p){rod('t23-tree-trunk',[x,.06,z],[x,h*.62,z],.095,'#625d4b',p);for(let i=0;i<18;i++){let layer=Math.floor(i/6),angle=i*2.399,rr=r*(.65-layer*.10),a=new T.Mesh(new T.IcosahedronGeometry(1,1),mat(['#536a40','#5e7544','#647b49','#49633d'][i%4]));a.position.set(x+Math.cos(angle)*rr*.66,h*(.44+layer*.17)+(i%3)*h*.024,z+Math.sin(angle)*rr*.57);a.scale.set(rr*.68,h*(.16-layer*.018),rr*.72);p.add(a)}}tree(-4.0,F+.48,4.8,1.05,C);for(let [x,z] of [[-3.6,F+2.0],[3.45,F+2.2],[4.55,3.7]]){box('t23-planter',x,.02,z,.62,.32,.60,'#9a7862',C);tree(x,z,1.0,.36,C)}
box('t23-lane',0,-.09,F+2.1,9.15,.08,3.65,'#7e837d',C);
return {s,w:9.0,d:14.6,h:H+2.75,footprint:[W,Dep]};
}