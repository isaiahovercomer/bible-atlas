import * as T from '../vendor/three/three.module.min.js'
// B1 of 瑞聯天地 B區. Primary model is the signed street entrance, not the 24F condominium.
export function keyuan(context=false){
const s=new T.Group(),mm=new Map(),gray='#78817e',slat='#667475',tile='#e0dfd7',grille='#a4aaa5',gold='#a38c63',brown='#705b4f',green='#8ba745',concrete='#b4b9b8',glass='#2f4751',white='#e6e8e4';
function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:[gray,slat,grille,gold].includes(c)?.27:0}));return mm.get(c)}
let tileTex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#7e8585';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#dfdfda','#d4d6d3','#e2e1dc'][(i*7+j*5)%3];g.fillRect(i*16+.65,j*16+.65,14.7,14.7)}tileTex=new T.CanvasTexture(cv);tileTex.colorSpace=T.SRGBColorSpace;tileTex.wrapS=tileTex.wrapT=T.RepeatWrapping}
function group(n,p=s){let g=new T.Group();g.name=n;p.add(g);return g}
function box(n,x,y,z,w,h,d,c,p=s){let m=mat(c);if(c===tile&&tileTex){let t=tileTex.clone();t.repeat.set(Math.max(.5,w/1.1),Math.max(.5,h/1.1));t.needsUpdate=true;m=new T.MeshStandardMaterial({map:t,roughness:.88})}let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.name=n;o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.name=n;o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());p.add(o);return o}
function lettering(n,word,x,y,z,w,h,p=s,ink=white){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*220);cv.height=Math.ceil(h*220);const g=cv.getContext('2d');g.font='bold '+Math.floor(cv.height*.81)+'px "Microsoft JhengHei","Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.fillText(word,cv.width/2,cv.height*.51,cv.width*.98);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.name=n;o.userData.text=word;o.position.set(x,y,z);p.add(o);return o}
function louvers(p,x,w){box('ky-sign-backing',x,3.15,1.83,w,1.66,.12,'#526160',p);for(let j=0;j<28;j++)box('ky-louver',x,3.19+j*.058,1.939,w,.023,.09,slat,p);for(const a of [-1,1])box('ky-metal-edge',x+a*w/2,3.15,1.96,.055,1.66,.07,grille,p)}
function gridded(p,n,x,y,z,w,h,cols,rows){box(n+'-dark-back',x,y,z,w,h,.05,'#3d4646',p);for(let i=0;i<=cols;i++)box(n+'-vertical',x-w/2+w*i/cols,y,z+.05,.028,h,.03,grille,p);for(let j=0;j<=rows;j++)box(n+'-horizontal',x,y+j*h/rows,z+.055,w,.026,.03,grille,p)}
const structure=group('ky-primary-entrance');
box('ky-left-pier',-2.8,0,1.64,.55,3.23,.52,slat,structure);
box('ky-entry-right-pier',1.64,0,1.64,.30,3.22,.48,gold,structure);
box('ky-right-column',3.55,0,1.30,.43,4.91,.63,tile,structure);
box('ky-overhead-roof',.39,3.05,-.12,6.73,.22,3.71,'#b0b3ad',structure);
box('ky-back-wall',.39,-.12,-5.75,6.73,3.42,.20,'#27383e',structure);
box('ky-left-ramp-wall',-2.64,-.12,-2.9,.24,3.23,5.8,tile,structure);
box('ky-right-ramp-wall',1.65,-.12,-2.9,.24,3.23,5.8,tile,structure);
const sign=group('ky-entry-sign',structure);louvers(sign,.39,6.72);lettering('ky-name','台中市召會科園會所',.37,4.16,2.005,6.40,.64,sign);lettering('ky-english','The Church in Taichung City Ke Yuan Meeting Hall',.37,3.60,2.006,6.45,.32,sign);
const q=group('ky-current-shutter',structure);
box('ky-shutter-gray',-.54,.025,1.73,4.10,2.03,.15,'#777b7a',q);
for(let j=0;j<29;j++)box('ky-shutter-slat',-.54,.06+j*.068,1.823,4.03,.023,.04,'#62696a',q);
gridded(q,'ky-shutter-upper-grille',-.54,2.07,1.76,4.05,.92,22,6);
const door=group('ky-gold-door',structure);box('ky-gold-frame',2.51,0,1.75,1.38,3.0,.16,gold,door);box('ky-lower-door',2.51,.07,1.85,1.17,1.75,.07,'#877d6b',door);gridded(door,'ky-door-transom',2.51,2.05,1.84,1.14,.83,7,6);
for(let j=-6;j<12;j++){let a=j*.16;let z=1.958;let x0=Math.max(-.53,-.53+a),x1=Math.min(.53,.53+a);if(x1>x0)for(const k of [-1,1])rod('ky-door-diamond',[2.51+k*x0,.38+(x0+.53-a)*.91,z],[2.51+k*x1,.38+(x1+.53-a)*.91,z],.012,grille,door)}
box('ky-door-handle',2.91,.82,1.98,.035,.24,.035,grille,door);
box('ky-door-threshold',2.51,-.025,2.03,1.55,.055,.43,concrete,door);
box('ky-traffic-housing',-2.76,2.88,1.97,.71,.35,.14,'#434b47',structure);
for(const [n,x,c] of [['red',-2.95,'#792f27'],['green',-2.57,'#46a666']]){let o=new T.Mesh(new T.CircleGeometry(.133,24),new T.MeshStandardMaterial({color:c,emissive:n==='green'?'#29794a':'#100403',emissiveIntensity:.4}));o.name='ky-traffic-light-'+n;o.position.set(x,3.055,2.057);structure.add(o)}
const ramp=group('ky-open-ramp',structure);ramp.visible=false;
let b=box('ky-down-slope',-.52,-.76,-2.1,4.08,.16,8.0,'#949d9e',ramp);b.rotation.x=-.135;
box('ky-green-wall',-2.48,-.80,-2.4,.19,1.45,6.8,green,ramp);
box('ky-pale-upper-wall',-2.48,.65,-2.4,.19,2.34,6.8,'#e0e0d0',ramp);
box('ky-blue-rear-doors',-.52,-.98,-5.5,3.85,2.30,.13,'#294c5a',ramp);
for(let j=0;j<5;j++)box('ky-fluorescent',-.52,2.90,1.12-j*1.3,1.25,.07,.12,'#edf2e8',ramp);
rod('ky-handrail',[1.455,.88,1.45],[1.455,.03,-5.3],.035,grille,ramp);
const fore=group('ky-forecourt');box('ky-apron',.39,-.14,3.35,6.95,.12,3.35,concrete,fore);box('ky-drain',-.46,-.015,4.91,4.21,.025,.22,'#49595b',fore);for(let i=0;i<18;i++)box('ky-drain-grille',-2.42+i*.23,.013,4.91,.045,.024,.24,gray,fore);box('ky-yellow-boundary',3.64,.002,3.35,.075,.014,3.32,'#c2a646',fore);
function plant(x,z,scale=1,p=fore){let o=new T.Mesh(new T.CylinderGeometry(.23*scale,.17*scale,.43*scale,12),mat('#786c54'));o.position.set(x,.21*scale,z);p.add(o);for(let k=0;k<3;k++){let l=new T.Mesh(new T.SphereGeometry(.27*scale,10,8),mat(['#527b39','#688c3f','#81994e'][k]));l.position.set(x+(.13*k-.13)*scale,.52*scale+k*.09,z);p.add(l)}}
for(const [x,z,sc] of [[-2.75,2.47,.75],[-2.68,3.17,1.0],[3.28,2.21,.65],[3.31,3.08,1.05],[3.32,3.81,.82]])plant(x,z,sc);
if(context){
const parking=group('ky-parking-context');parking.userData.isHall=false;louvers(parking,-6.90,8.0);const pn=group('ky-parking-name',parking);pn.userData.text='瑞聯天地 B區停車場';lettering('ky-parking-title','瑞聯天地',-6.9,4.08,2.006,4.1,.46,pn);lettering('ky-parking-subtitle','B區停車場',-6.9,3.62,2.006,4.1,.36,pn);for(const x of [-8.91,-4.90]){box('ky-community-parking-door',x,0,1.75,3.82,3.05,.14,brown,parking);for(let j=0;j<10;j++)box('ky-parking-panel',x,.11+j*.292,1.84,3.75,.027,.035,'#9a8272',parking)}for(const x of [-10.85,-6.94,-2.93])box('ky-parking-column',x,0,1.72,.35,3.23,.45,grille,parking);
box('ky-context-road',-3.1,-.2,7.20,26,.12,6.1,'#727a7d',parking);box('ky-parking-apron',-6.9,-.15,3.34,8.05,.13,3.36,'#a5a8a5',parking);
box('ky-adjacent-tile-wall',4.45,0,1.40,1.40,4.95,.48,tile,parking);box('ky-adjacent-blue-soffit',4.9,4.45,1.78,2.2,.35,1.25,'#467b96',parking);const host=group('ky-host-context');host.userData.isHall=false;host.visible=false;
box('ky-community-podium',5.90,0,-2.40,4.35,5.15,9.2,tile,host);box('ky-blue-podium-ceiling',5.88,4.63,1.84,4.20,.30,1.44,'#467b96',host);box('ky-podium-glass',5.9,3.24,1.91,3.95,1.35,.12,glass,host);
const floors=24,fh=2.76,base=5.1,tw=14.0,td=13.0,tx=6.1,tz=-8.8;
box('ky-residential-base',tx,0,tz,tw,base,td,tile,host);box('ky-residential-tower',tx,base,tz,tw,(floors-1)*fh,td,tile,host);
for(let i=0;i<floors-1;i++){let y=base+i*fh;box('ky-gray-band',tx,y+.15,tz+td/2+.03,tw,.62,.09,'#7c8287',host);for(const dx of [-5.1,-1.7,1.7,5.1]){box('ky-bay',tx+dx,y+.88,tz+td/2+.31,2.16,1.64,.60,tile,host);box('ky-window',tx+dx,y+1,tz+td/2+.65,1.72,1.41,.06,glass,host);box('ky-window-mullion',tx+dx,y+1.02,tz+td/2+.71,.055,1.4,.06,grille,host);if((i+Math.round(dx))%3===0)box('ky-ac',tx+dx+.64,y+.50,tz+td/2+.5,.66,.49,.42,'#a7aca8',host)}}
box('ky-host-roof',tx,base+(floors-1)*fh,tz,tw,.42,td,tile,host);
}
return {s,mats:[...mm.values()]}
}
