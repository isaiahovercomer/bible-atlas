import * as T from '../vendor/three/three.module.min.js';
// Wulai 82 shared mixed-use host; 2025 visible orange roof lettering and 2019 historical white sign.
export function newtaipeiWulai(context=false){
const s=new T.Group();s.userData={roofSurveyed:false,footprintSurveyed:false,publicFrontageVerified:true,unitVerified:false,groundOnly:false,registeredFloors:3,visibleLevels:3};const m=new Map(),geo=new T.BoxGeometry(1,1,1),cream='#e8e8e2',brick='#625e58',edge='#9b675b',metal='#a09c90',dark='#353f47',red='#a14e48',white='#eee8dc',brown='#807468',glass='#515b5b';
function mat(color){if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.86}));return m.get(color)}
function group(n,p=s){let o=new T.Group();o.name=n;p.add(o);return o}
const tiles=new Map();function tile(c,w,h){if(typeof document==='undefined')return mat(c);let key=c+'_'+w+'_'+h;if(tiles.has(key))return tiles.get(key);const cv=document.createElement('canvas');cv.width=cv.height=256;let g=cv.getContext('2d');g.fillStyle=c===brick?'#b89984':'#aaa693';g.fillRect(0,0,256,256);for(let x=0;x<32;x++)for(let y=0;y<32;y++){g.fillStyle=c===brick?['#a96f5c','#a26b58','#b17b66'][(x+y*3)%3]:['#c7c3b2','#c0bdad','#d0c9b8'][(x*7+y)%3];g.fillRect(x*8+.45,y*8+.45,7.1,7.1)}let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(.4,w/2.1),Math.max(.4,h/2.1));t.anisotropy=4;let a=new T.MeshStandardMaterial({map:t,roughness:.85});tiles.set(key,a);return a}
function box(n,x,y,z,w,h,d,c,p=s){let o=new T.Mesh(geo,mat(c));o.name=n;o.position.set(x,y+h/2,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(n,a,b,r,c,p=s){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),7),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
function letters(n,t,x,y,z,w,h,ink,p=s,vert=false){let a=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){let cv=document.createElement('canvas');cv.width=Math.max(32,Math.ceil(w*220));cv.height=Math.max(32,Math.ceil(h*220));let g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.width*.94/(vert?1:t.length),cv.height*.89/(vert?t.length:1)))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillStyle=ink;if(n==='nt26-north-scripture'||n==='nt26-south-scripture'){g.font='bold '+Math.floor(Math.min(cv.height*.87,cv.width*.91/t.length))+'px Microsoft JhengHei,Microsoft JhengHei,serif';for(let i=0;i<t.length;i++)g.fillText(t[i],cv.width*(.02+.96*(i+.5)/t.length),cv.height*.5)}else for(let i=0;i<(vert?t.length:1);i++)g.fillText(vert?t[i]:t,cv.width/2,cv.height*(vert?(i+.5)/t.length:.5));let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;a=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),a);o.name=n;o.position.set(x,y,z);o.userData.text=t;p.add(o);return o}
function emblem(n,x,y,z,r,ink,p=s){let q=group(n,p);q.position.set(x,y,z);for(let rad of [r,r*.82])q.add(new T.Mesh(new T.TorusGeometry(rad,.014,8,44),mat(ink)));for(let i=0;i<6;i++){let a=i*Math.PI/3;let o=new T.Mesh(new T.TorusGeometry(r*.22,.009,7,14),mat(ink));o.position.set(r*.47*Math.cos(a),r*.47*Math.sin(a),.009);q.add(o)}return q}





const R=s,W=11.2,D=11.6,F=D/2,H=12.4,cream49='#c4c3ae',mint='#afbeb0',steel='#bfc8c3',teal='#488c96',blue='#167da4',orange='#cf8145',rust='#754834',gray='#67675d',slate='#505d60';
s.userData={sharedHost:true,publicFrontageVerified:true,hallFloor:4,registeredFloors:null,unitVerified:false,publicEntranceVerified:false,visibleLevels:3,estimatedLevels:4,roofSurveyed:false,roofSatelliteVerified:true,footprintSurveyed:false,streetDate:'2025-04 / 2019-10'};
const P=group('wl-shared-host',R);P.userData.isHall=false;
box('wl-main-concrete-mass',0,0,-.4,W,H-.8,D-.8,cream49,P);
for(let x of [-W/2+.18,0,W/2-.18])box('wl-pale-column',x,3.3,F-.55,.4,H-3.5,.46,'#baba9e',P);
function planeSign(n,t,x,y,z,w,h,ink,parent){let o=letters(n,t,x,y,z,w,h,ink,parent);if(typeof document!=='undefined'&&n==='wl-drink-shop-text'){let cv=document.createElement('canvas');cv.width=1200;cv.height=180;let g=cv.getContext('2d');g.font='900 143px Noto Sans CJK TC, Microsoft JhengHei, sans-serif';g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#e4f0f1';g.fillStyle=ink;g.strokeText(t,600,91,1180);g.fillText(t,600,91,1180);let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;o.material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})}return o}
const Ground=group('wl-commercial-current',R);Ground.userData.isHall=false;Ground.position.z=F;
function shutter(n,x,w){let q=group(n,Ground);box('wl-shutter-dark-depth',x,.23,-.10,w,2.43,.20,'#28656e',q);for(let i=0;i<29;i++)box('wl-turquoise-slats',x,.27+i*.081,.035,w-.03,.068,.10,i%3===0?'#5c9fa7':teal,q);box('wl-shutter-frame',x,2.63,.035,w+.1,.13,.15,'#5a7977',q);return q}
shutter('wl-left-wide-teal-shutter',-2.65,4.83);shutter('wl-right-teal-shutter',2.85,4.57);
for(let x of [-5.32,.02,5.28])box('wl-turquoise-store-pillar',x,0,.05,.37,2.82,.42,'#73b1b7',Ground);
box('wl-no82-plaque',.03,1.92,.285,.35,.20,.034,'#e6e8e1',Ground);planeSign('wl-door-number','82',.03,2.02,.311,.29,.17,'#234c55',Ground);
box('wl-bright-blue-store-fascia',0,3.04,.38,W-.3,1.07,.32,blue,Ground);
for(let x of [-W/2+.24,W/2-.24])box('wl-fascia-white-end-line',x,3.1,.555,.045,.96,.035,'#d4e1e0',Ground);
for(let y of [3.10,4.04])box('wl-fascia-white-long-line',0,y,.555,W-.45,.045,.035,'#d4e1e0',Ground);
planeSign('wl-drink-shop-text','誰啦 手搖飲',-2.04,3.57,.56,6.1,.87,'#25323c',Ground);
planeSign('wl-food-shop-text','波特曼香雞排',3.31,3.80,.56,4.05,.42,'#dce5e5',Ground);planeSign('wl-food-shop-second','臭豆腐',3.31,3.30,.56,3.94,.40,'#e4e7e3',Ground);
const aw=box('wl-blue-white-retractable-awning',0,2.79,1.05,W+.20,.13,1.58,'#22587a',Ground);aw.rotation.x=-.18;box('wl-awning-front-white-lit-edge',0,2.63,1.79,W+.22,.08,.09,'#f2ede6',Ground);
box('wl-front-commercial-step',0,0,1.25,W+.2,.21,2.5,'#9b8777',Ground);
const stairs=group('wl-left-stairs',R);stairs.userData.isHall=false;
for(let i=0;i<10;i++)box('wl-uphill-concrete-step',-6.10,i*.165,F+1.9-i*.43,1.70,.165,.47,'#77746e',stairs);
box('wl-stair-top-landing',-6.10,1.50,F-2.05,1.72,.17,1.02,'#77766d',stairs);
box('wl-left-metal-gate-frame',-6.10,1.67,F-2.24,1.66,2.13,.11,'#aeb1a4',stairs);
box('wl-left-metal-gate-panel',-6.10,1.79,F-2.14,1.44,1.88,.085,'#666e68',stairs);
for(let i=0;i<11;i++)box('wl-left-gate-vertical-grille',-6.76+i*.13,1.80,F-2.063,.035,1.86,.035,steel,stairs);
for(let y of [1.94,2.60,3.52])box('wl-left-gate-crossbar',-6.10,y,F-2.04,1.55,.06,.05,steel,stairs);
box('wl-hillside-retaining-wall',-7.32,0,F-.15,.74,2.95,4.7,'#6e6a5d',stairs);
for(let i=0;i<12;i++){let p=new T.Mesh(new T.IcosahedronGeometry(.28,0),mat(['#77776b','#8c897d','#52564e'][i%3]));p.scale.set(.7,1.1,1.2);p.position.set(-6.94,.24+(i%6)*.43,F-1.8+Math.floor(i/6)*1.8);stairs.add(p)}
function rail(n,parent,y,z,w,vertical=false){let q=group(n,parent);box('wl-silver-rail-top',0,y+1.01,z,w,.065,.065,steel,q);box('wl-silver-rail-base',0,y+.12,z,w,.06,.055,steel,q);if(vertical){for(let j=0;j<Math.floor(w/.19);j++)box('wl-vertical-balcony-grilles',-w/2+.10+j*.19,y+.13,z,.033,.89,.035,steel,q)}else{for(let j=0;j<6;j++)box('wl-horizontal-silver-rails',0,y+.22+j*.135,z,w,.035,.044,steel,q);for(let j=0;j<9;j++)box('wl-square-balcony-frame',-w/2+j*w/8,y+.10,z,.075,.96,.065,steel,q)}return q}
function slab(n,y,d,colour){return box(n,0,y,F+d/2-.18,W+.22,.21,d,colour,P)}
slab('wl-mid-floor-slab',3.30,.32,'#a7aa9d');slab('wl-third-floor-cantilever',6.26,2.10,'#92948a');slab('wl-fourth-floor-cantilever',9.44,1.92,'#b8b29b');
const Mid=group('wl-upper-frontage',R);Mid.position.z=F+.1;
function bay(y,h,w,c){box('wl-recessed-mint-wall',0,y,-.40,w,h,.18,c,Mid);for(let j=0;j<4;j++){let x=-w/2+(j+.5)*w/4;box('wl-dark-window-opening',x,y+.35,-.24,w/4-.35,h-.72,.11,'#546b66',Mid);box('wl-silver-window-mullion',x,y+.35,-.15,.045,h-.72,.05,steel,Mid)}}
bay(3.76,2.4,W-1.0,'#b3b4a6');bay(6.65,2.5,W-1.0,mint);bay(9.72,2.15,W-1.0,'#a8a895');
const lower=box('wl-dark-brown-long-lower-awning',0,5.98,1.06,W+.32,.16,2.25,'#675145',Mid);lower.rotation.x=-.19;
rail('wl-third-horizontal-rail',Mid,6.43,1.87,W+.03,false);rail('wl-fourth-vertical-grille',Mid,9.53,1.64,W+.08,true);
for(let x of [-5.35,-2.68,0,2.68,5.35]){box('wl-third-silver-upright',x,6.42,1.76,.075,3.08,.08,steel,Mid);box('wl-fourth-roof-upright',x,9.58,1.56,.095,2.94,.10,'#7f8b80',Mid)}
for(let x of [-3.6,.1,3.7]){box('wl-red-orange-structural-bracket',x,8.84,.66,.21,.41,.32,'#ad6549',Mid)}
box('wl-third-green-translucent-canopy',0,9.28,1.21,W+.18,.1,1.48,'#9bb99a',Mid);
const current=group('wl-current-roof-glyphs',Mid);for(let j=0;j<52;j++)box('wl-top-full-height-silver-grille',-5.15+j*.198,9.68,1.51,.023,2.42,.025,'#919c93',Mid);
for(let i=0;i<4;i++){let x=[-1.6,-.10,2.18,3.70][i];planeSign('wl-current-glyph-'+i,['來','烏','穌','耶'][i],x,10.93,1.73,1.22,1.16,orange,current)}
// 2019 dated sign is separate, not superimposed on 2025.
const historical=group('wl-historical-signs',Mid);historical.visible=false;
box('wl-2019-white-banner',.0,9.74,1.77,W-.80,.96,.085,'#c8c5ad',historical);planeSign('wl-2019-church-name','烏來教會聚會所',-2.40,10.22,1.823,5.55,.76,'#b66b66',historical);planeSign('wl-2019-scripture','神愛世人・耶穌是主',2.92,10.23,1.823,4.50,.46,'#77766d',historical);
const historicalShop=group('wl-historical-shop',R);historicalShop.visible=false;historicalShop.userData.isHall=false;
box('wl-historical-left-yellow-frame',-2.7,.18,F+.08,4.9,2.7,.23,'#bba34a',historicalShop);box('wl-historical-open-shop-dark',-2.7,.41,F+.205,4.45,2.14,.09,'#5e5042',historicalShop);box('wl-historical-right-brown-shutter',2.8,.23,F+.11,4.65,2.55,.20,'#8a4d3c',historicalShop);for(let i=0;i<28;i++)box('wl-historical-shutter-brown-slats',2.8,.27+i*.084,F+.23,4.62,.06,.07,'#a66b51',historicalShop);box('wl-historical-blue-awning',0,2.80,F+1.02,W,.16,1.48,'#346b91',historicalShop);
box('wl-2019-brown-restaurant-fascia',0,3.04,F+.58,W-.3,1.07,.34,'#70473e',historicalShop);box('wl-2019-red-fascia-edge',0,3.11,F+.765,W-.46,.08,.035,'#b65848',historicalShop);planeSign('wl-2019-restaurant-text','阿泰小舖',-1.6,3.57,F+.77,6.1,.87,'#e0d9c9',historicalShop);
const Roof=group('wl-roof-context',R);Roof.userData.isHall=false;
const roofTilt=group('wl-roof-sloped-frame',Roof);roofTilt.position.y=H;roofTilt.rotation.x=-.045;
box('wl-gray-corrugated-roof',0,0,0,W+.66,.18,D+3.4,'#697578',roofTilt);
for(let i=0;i<34;i++)box('wl-roof-sheet-rib',-W/2-.3+i*(W+.6)/33,.18,0,.04,.045,D+3.4,'#858d87',roofTilt);
box('wl-rusty-orange-roof-underside',0,-.15,F+.60,W+.55,.16,2.08,rust,roofTilt);
for(let x of [-5.0,-2.5,0,2.5,5.0])box('wl-roof-metal-rafter',x,-.25,F+.60,.08,.09,2.13,'#6d6a5e',roofTilt);
const N=group('wl-neighbor-context',R);N.userData.isHall=false;
const N80=group('wl-no80-neighbor',N);N80.userData.isHall=false;
if(context){box('wl-no80-separate-body',9.1,0,-.35,6.55,10.8,D-.3,'#c1b7a0',N80);box('wl-no80-green-orange-red-fascia',9.1,3.10,F+.2,6.55,1.10,.35,'#e5e2d8',N80);for(let [j,c] of ['#dc7139','#3a7554','#b8463d'].entries())box('wl-no80-commercial-stripe',9.1,3.87-j*.28,F+.398,6.49,.15,.04,c,N80);box('wl-no80-door',9.1,.12,F+.08,5.6,2.8,.15,'#56645d',N80);box('wl-no80-roof',9.1,10.8,0,6.9,.16,D+1.8,'#7e6250',N80);box('wl-hillside-context',-5.5,0,-10.1,8.7,4.6,8.5,'#919281',N);for(let x of [-8.2,-5.5,-2.9]){let o=new T.Mesh(new T.IcosahedronGeometry(2,1),mat('#5b7950'));o.scale.set(1.3,1.15,1);o.position.set(x,5.7,-8.75);N.add(o)}}N.visible=false;
return {s}}
