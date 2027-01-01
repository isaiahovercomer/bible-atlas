import * as T from '../vendor/three/three.module.min.js'
// 南陽路203號. Five visible main levels, taller two-opening tower; dimensions reconstructed from visible facade and aerial, not architectural survey.
export function shalu(context=false){
const s=new T.Group(),mm=new Map(),tile='#a59b98',darktile='#8e8483',frame='#403c3b',glass='#4e646e',bronze='#5f514b',slat='#3d3837',cream='#c8c3b8',white='#f0eee6',stone='#9b9c96';
function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:c===bronze?.24:0}));return mm.get(c)}
const tx={};if(typeof document!=='undefined')for(const [c,base,tones] of [[tile,'#8d8581',['#a89f9b','#a79c97','#b1a6a0']],[darktile,'#827977',['#918685','#938a86','#9d918c']]]){let cv=document.createElement('canvas');cv.width=256;cv.height=128;let g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,128);for(let j=0;j<16;j++)for(let i=0;i<12;i++){g.fillStyle=tones[(i*3+j*5)%tones.length];g.fillRect(i*256/12+.55,j*8+.5,256/12-1.1,7.0)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;tx[c]=t}
function material(c,w,h){if(!tx[c])return mat(c);const t=tx[c].clone();t.repeat.set(Math.max(.5,w/1.9),Math.max(.5,h/1.3));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.87})}
function group(n,p=s){let g=new T.Group();g.name=n;p.add(g);return g}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,Math.max(w,d),h));o.position.set(x,y+h/2,z);o.name=n;o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,p=s,rot=0,vert=false){let m=new T.MeshBasicMaterial({color:white});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.ceil(w*220);cv.height=Math.ceil(h*220);let g=cv.getContext('2d');g.fillStyle=white;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.86/(vert?1:word.length),cv.height*.94/(vert?word.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vert)for(let i=0;i<word.length;i++)g.fillText(word[i],cv.width/2,cv.height*(i+.5)/word.length);else g.fillText(word,cv.width/2,cv.height/2);let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=rot;o.name=n;o.userData.text=word;p.add(o);return o}
const W=14.1,D=11.6,F=5.55,B=-6.0,H=16.3;
function window(n,x,y,z,w,h,p=s,rot=0,curtain=false){let q=group(n,p);q.position.set(x,y,z);q.rotation.y=rot;box(n+'-recess',0,0,0,w+.1,h+.1,.115,frame,q);box(n+'-glass',0,.06,.068,w-.12,h-.12,.1,glass,q);for(const a of [-1,1])box(n+'-edge',a*(w/2-.025),0,.145,.055,h,.05,frame,q);box(n+'-mid',0,h*.69,.145,w,.06,.06,frame,q);if(w>1.45)box(n+'-center',0,.02,.145,.06,h-.04,.05,frame,q);if(curtain){for(let i=0;i<4;i++)box(n+'-curtain',-w*.36+i*w*.065,.12,.137,w*.055,h-.24,.018,cream,q)}return q}
box('slu-main-body',.03,0,F-D/2,8.36,H,D,tile);box('slu-lower-west-wing',5.23,0,F-D/2,2.04,H-.88,D,tile);box('slu-east-tower-body',-5.27,0,F-D/2,3.56,H,D,darktile);
const A=group('slu-ground-glazing');for(let i=0;i<3;i++){let x=-.64+i*2.71;window('slu-ground-bay',x,.35,F+.05,2.45,2.85,A,0,i===2);box('slu-ground-sill',x,.19,F+.24,2.55,.15,.18,tile,A)}
const E=group('slu-main-entry');window('slu-black-double-door',-3.30,.06,F+.07,1.45,3.08,E);box('slu-door-central',-3.30,.08,F+.25,.075,2.93,.06,frame,E);for(const x of [-3.51,-3.08])rod('slu-door-handle',[x,1.02,F+.29],[x,1.69,F+.29],.028,'#a7aba5',E);
box('slu-number-plate',-2.43,2.71,F+.19,.39,.24,.035,'#303c50',E);lettering('slu-address','203',-2.43,2.83,F+.215,.37,.19,E);
const C=group('slu-left-canopy');box('slu-wood-louver-wall',-5.48,.45,F+.08,1.68,2.45,.12,bronze,C);for(let j=0;j<14;j++)box('slu-wood-louver',-6.24+j*.117,.45,F+.17,.038,2.45,.08,slat,C);box('slu-flat-entry-canopy',-4.8,3.16,F+1.38,4.52,.17,2.85,bronze,C);for(const x of [-6.87,-2.65])box('slu-canopy-post',x,0,F+2.55,.15,3.16,.15,bronze,C);
const BAL=group('slu-front-balconies');
for(let i=0;i<4;i++){const y=3.45+i*3.13;
 box('slu-front-band',1.05,y-.22,F+.07,10.35,.20,.15,darktile);
 window('slu-balcony-back-glazing',-2.62,y+.33,F+.11,1.56,2.25,BAL);
 box('slu-balcony-slab',-3.60,y-.055,F+.77,2.92,.25,1.55,tile,BAL);
 box('slu-balcony-parapet',-3.60,y+.18,F+1.43,2.92,.54,.18,tile,BAL);
 for(const x of [-5.02,-2.18])box('slu-balcony-side-parapet',x,y+.18,F+.8,.15,.54,1.34,tile,BAL);
 for(const z of [F+1.50])for(let j=0;j<3;j++)rod('slu-balcony-horizontal-railing',[-5.03,y+.80+j*.13,z],[-2.15,y+.80+j*.13,z],.023,bronze,BAL);
 for(const x of [-5.00,-3.60,-2.20])rod('slu-balcony-vertical-post',[x,y+.71,F+1.51],[x,y+1.15,F+1.51],.025,bronze,BAL);
 for(const x of [-5.02,-2.18])for(let j=0;j<3;j++)rod('slu-balcony-side-rail',[x,y+.80+j*.13,F+.12],[x,y+.80+j*.13,F+1.51],.022,bronze,BAL);
 for(const x of [-.72,.66,2.03,3.40])window('slu-vertical-window',x,y+.48,F+.14,.65,2.05,s);
 window('slu-right-wide-window',5.24,y+.61,F+.14,1.53,1.56,s);
 for(const x of [-1.36,-.04,1.34,2.71,4.08])box('slu-tall-vertical-fin',x,y+.20,F+.18,.27,2.75,.31,tile);
}
const roof=group('slu-roof-rail');box('slu-main-roof',.03,H,F-D/2,8.36,.19,D,tile,roof);box('slu-lower-wing-roof',5.23,H-.88,F-D/2,2.04,.19,D,tile,roof);
function rail(p,x1,z1,x2,z2,y){for(let j=0;j<2;j++)rod('slu-roof-rail-bar',[x1,y+.42+j*.42,z1],[x2,y+.42+j*.42,z2],.025,bronze,p);for(let j=0;j<=8;j++)rod('slu-roof-rail-post',[x1+(x2-x1)*j/8,y,z1+(z2-z1)*j/8],[x1+(x2-x1)*j/8,y+.84,z1+(z2-z1)*j/8],.027,bronze,p)}
rail(roof,-2.08,F,4.19,F,H+.17);rail(roof,4.19,F,4.19,B,H+.17);rail(roof,4.19,B,-2.08,B,H+.17);for(let j=0;j<8;j++)box('slu-roof-frosted-panel',-1.68+j*.78,H+.24,F+.01,.71,.69,.045,'#a4b2ac',roof);box('slu-west-wing-parapet',5.23,H-.69,F+.02,2.04,.26,.16,tile,roof);
const TOW=group('slu-open-tower');const tx0=-5.27,th=22.58,top=F-.08;
box('slu-tower-blank-east-face',-6.91,H,F-D/2,.28,th-H,D,darktile,TOW);
box('slu-tower-sign-front-face',-5.91,H,top,2.28,th-H,.28,darktile,TOW);
for(let i=0;i<2;i++){let y=H+i*3.04;box('slu-tower-open-level-slab',-4.83,y,F-D/2,4.44,.23,D,tile,TOW);box('slu-tower-open-front-right-pier',-2.76,y,F-.05,.37,3.0,.42,tile,TOW);box('slu-tower-open-front-left-pier',-4.82,y,F-.05,.29,3.0,.42,tile,TOW);box('slu-tower-open-front-lintel',-3.78,y+2.70,F-.02,1.78,.30,.39,tile,TOW);const a=box('slu-stair-diagonal-silhouette',-3.77,y+.78,F-.83,1.95,.18,.65,cream,TOW);a.rotation.z=.55;for(let j=0;j<2;j++)rod('slu-tower-open-level-railing',[-4.65,y+.54+j*.34,F+.16],[-2.94,y+.54+j*.34,F+.16],.023,bronze,TOW)}
box('slu-tower-roof',-4.79,22.36,F-D/2,4.55,.22,D,tile,TOW);rail(TOW,-7.04,F,-2.55,F,22.60);rail(TOW,-7.04,F,-7.04,B,22.60);rail(TOW,-2.55,F,-2.55,B,22.60);
let tank=new T.Mesh(new T.CylinderGeometry(.45,.45,1.03,20),mat('#899699'));tank.name='slu-rooftop-water-tank';tank.position.set(-3.40,23.10,F-2.05);TOW.add(tank);
const NS=group('slu-north-sign');box('slu-north-dark-board',-5.93,17.78,F+.15,2.15,4.79,.10,slat,NS);
for(let i=0;i<17;i++)box('slu-north-vertical-slat',-6.94+i*.126,17.79,F+.23,.056,4.76,.08,'#524742',NS);
lettering('slu-north-name','台中市召會',-5.38,20.22,F+.306,.87,4.33,NS,0,true);lettering('slu-north-hall','沙鹿會所',-6.36,19.45,F+.308,.60,2.85,NS,0,true);
const ES=group('slu-east-sign');let eq=group('slu-east-board',ES);eq.position.set(-7.13,17.78,F-1.16);eq.rotation.y=-Math.PI/2;box('slu-east-dark-board',0,0,0,2.15,4.79,.13,slat,eq);for(let i=0;i<17;i++)box('slu-east-vertical-slat',-1.0+i*.126,.01,.09,.055,4.76,.064,'#524742',eq);lettering('slu-east-verse','神愛世人',0,2.39,.15,1.43,4.45,eq,0,true);
const P=group('slu-forecourt-planters');box('slu-gray-forecourt',0,-.16,F+2.45,W+.4,.14,4.9,stone,P);box('slu-planter-raised-bed',1.85,0,F+1.09,7.62,.36,1.30,'#aaa9a0',P);for(let i=0;i<11;i++){let o=new T.Mesh(new T.SphereGeometry(.42+(i%3)*.08,10,8),mat(['#546f46','#687c45','#496a42'][i%3]));o.position.set(-1.52+i*.65,.55+(i%2)*.18,F+1.0);P.add(o)}
let rr=group('slu-front-ramp',P);let ramp=box('slu-entry-ramp',-3.28,.02,F+2.18,1.57,.16,4.30,'#c0c0b6',rr);ramp.rotation.x=.07;for(const x of [-4.18,-2.38])box('slu-ramp-side-edge',x,.02,F+2.15,.13,.12,4.1,'#adada1',rr);
if(context){const q=group('slu-neighbor-context');q.userData.isHall=false;box('slu-201-independent-low-roof',-9.8,0,-1.4,3.7,3.8,9.0,'#7faca1',q);box('slu-201-red-roof-rim',-9.8,3.78,-1.4,3.9,.18,9.3,'#875b50',q);box('slu-205-neighbor',9.7,0,-.8,5.2,10.0,12.0,'#b29b92',q);box('slu-205-green-awning',9.7,9.9,4.3,5.5,.24,2.7,'#558476',q);box('slu-nanyang-road',1,-.20,F+6.6,35,.12,5.1,'#787e7e',q);for(let k=0;k<8;k++)box('slu-road-yellow',-14+k*4,-.065,F+6.5,2.4,.025,.08,'#cfb34e',q)}
return {s,mats:[...mm.values()]}
}
