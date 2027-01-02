import * as T from '../vendor/three/three.module.min.js';
// 2025-06 街景；2022-11 入口歷史直式經文牌。
export function taipeiSeventyeight(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map(),gray='#8e8c84',stone='#777970',blue='#537887',glass='#677f7e',rust='#78654f',dark='#434745',green='#45695b';
 s.userData={sharedHost:true,hallFloor:-1,hostLevelsVerified:false,exactB1EntranceVerified:false,roofScriptureVerified:false,footprintSurveyed:false,publicFrontageVerified:true,streetDate:'2025-06',historicSignDate:'2022-11'};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*.92/(vertical?1:t.length),cv.height*.88/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const W=13.4,D=12.4,F=D/2,H=11.7,brick='#a16d57',trim='#795745',greenGlass='#527e74',ivory='#c8c8b7',bronze='#443e35',concrete='#9f9e96';
 const host=group('t78-shared-brick-host');host.userData.isHall=false;
 box('t78-brick-host',0,0,0,W,H,D,brick,host);
 for(let i=0;i<39;i++)box('t78-facade-tile-row',0,.17+i*.29,F+.012,W,.018,.017,'#956956',host);
 function pane(n,x,y,z,w,h,frame,columns,p=host){
  box(n,x,y,z,w,h,.085,frame,p);for(let i=0;i<columns;i++){let xx=x-w/2+(i+.5)*w/columns;box(n+'-glass',xx,y+.11,z+.058,w/columns-.105,h-.22,.04,greenGlass,p);box(n+'-transom',xx,y+h*.72,z+.084,w/columns-.055,.04,.025,frame,p);}
 }
 function bars(n,x,y,z,w,h,p=host){box(n,x,y,z,w,h,.08,'#545e56',p);for(let i=0;i<7;i++)box(n+'-bar',x,y+.08+i*(h-.16)/6,z+.07,w,.038,.045,ivory,p);for(const dx of [-.24,.24])box(n+'-vertical',x+dx,y,z+.08,.04,h,.04,ivory,p);}
 function awning(n,x,y,z,w,d,p=host){const q=box(n,x,y,z,w,.10,d,'#598b69',p);q.rotation.x=.21;for(let i=0;i<=Math.floor(w/.65);i++){const t=box(n+'-rib',x-w/2+i*.65,y+.04,z,.045,.085,d,'#35614d',p);t.rotation.x=.21;}}
 // Four above-grade visible bands and two distinct stair towers; side and roof mass approximate.
 for(const [x,n] of [[-6.07,'left'],[6.07,'right']]){const tower=group('t78-twin-tower-'+n,host);box('t78-tower-shaft',x,6.4,2.28,1.23,7.0,5.5,brick,tower);box('t78-tower-roof-edge',x,13.38,2.28,1.47,.20,5.8,trim,tower);const q=new T.Mesh(new T.SphereGeometry(.79,20,10,0,Math.PI*2,0,Math.PI/2),mat('#7b6554'));q.scale.set(1,.75,2.85);q.position.set(x,13.58,2.28);tower.add(q);box('t78-arched-tower-window',x,12.08,5.06,.52,.80,.06,'#455e59',tower);}
 for(const x of [-.45,5.95]){const c=new T.Mesh(new T.CylinderGeometry(.17,.19,2.15,16),mat('#aaa193'));c.position.set(x,7.50,F+.26);host.add(c);box('t78-column-capital',x,8.53,F+.26,.39,.13,.39,'#aaa193',host)}
 box('t78-roof-cornice',0,11.55,F+.16,13.8,.25,.52,trim,host);box('t78-roof-parapet',0,11.8,F+.14,13.4,.42,.28,brick,host);
 // Continuous ground floor windows & paired doors, left door is not verified hall access.
 for(const [x,y] of [[-5,1.05],[-1.5,1.05],[1.45,1.05],[3.9,1.05]])bars('t78-ground-grille',x,y,F+.04,1.25,1.32);
 for(const [x,n] of [[-3.6,'left'],[5.3,'right']]){box('t78-'+n+'-door',x,.25,F+.09,1.20,2.35,.13,'#695743',host);box('t78-door-trim',x,2.44,F+.19,1.40,.12,.16,ivory,host);awning('t78-'+n+'-entry-awning',x,2.74,F+.46,2.06,.91);box('t78-threshold',x,.10,F+.51,1.6,.15,.77,concrete,host);}
 box('t78-right-tiny-plate',6.0,1.92,F+.19,.23,.15,.075,'#a64537',host); // visible color only; inscription unreadable
 // 2F enclosed balconies and 3F/4F green glass, white right projecting enclosure.
 box('t78-front-lower-enclosed-bay',0,3.0,F+.55,W,2.37,1.15,brick,host);
 pane('t78-enclosed-balcony-left',-3.3,3.93,F+1.16,6.4,1.45,'#9a9d8b',8);
 pane('t78-enclosed-balcony-right',3.38,3.93,F+1.16,6.3,1.45,'#c4c7bc',7);
 for(const [x,w] of [[-3.25,5.1],[3.22,5.1]]){pane('t78-upper-green-glass',x,9.20,F+.10,w,1.85,'#5e806d',6);}
 awning('t78-green-canopy',0,11.09,F+.73,12.8,1.55);awning('t78-mid-left-green-canopy',-3.24,8.40,F+.51,5.4,1.16);
 pane('t78-mid-left-glass',-3.24,6.78,F+.15,5.15,1.55,'#577c67',6);
 box('t78-mid-right-projecting-window',3.18,6.68,F+.68,4.45,1.71,1.27,ivory,host);pane('t78-mid-right-white-glass',3.18,6.84,F+1.34,4.33,1.45,'#dedfd4',5);
 for(let i=0;i<22;i++)box('t78-upper-white-lattice',.6+i*.24,9.1,F+.72,.045,.48,.065,'#e1ddca',host);box('t78-upper-white-railing',3.30,9.60,F+.75,5.45,.07,.08,ivory,host);
 for(const [x,y,z] of [[-4.8,8.82,F+.42],[-4.6,6.56,F+.49],[2.2,6.0,F+.47],[3.3,6.0,F+.47],[-1.4,.52,F+.49],[1.2,.52,F+.49],[2.45,.52,F+.49],[3.6,.52,F+.49]]){box('t78-ac-unit',x,y,z,.77,.62,.38,ivory,host);box('t78-ac-grille',x,y+.1,z+.21,.49,.41,.025,'#828b80',host)}
 // Public sidewalk, channel and separate pedestrian bridges; no assumed private B1 route.
 const ground=group('t78-drainage-channel');box('t78-channel-floor',0,-.82,F+3.2,16,.15,3.4,'#678069',ground);box('t78-channel-bank',0,-.62,F+1.7,16,.62,.30,concrete,ground);box('t78-channel-bank',0,-.62,F+4.9,16,.62,.30,concrete,ground);
 box('t78-sidewalk',0,-.12,F+6.3,18,.14,2.6,'#c0c0bb',ground);for(let j=0;j<3;j++)for(let i=0;i<15;i++)if((i+j)%3===0)box('t78-gray-paving',-8.4+i*1.2,.024,F+5.4+j*.7,1.15,.012,.65,'#828a8c',ground);
 function fence(n,x,z,w,d,p){box(n+'-top',x,.82,z,w,.06,d,'#494b42',p);const L=Math.max(w,d);for(let i=0;i<=Math.floor(L/.23);i++){const q=-L/2+i*.23;box(n+'-rail',x+(w>d?q:0),.08,z+(d>w?q:0),.035,.76,.04,'#494b42',p);}}
 for(const [x,n] of [[-5.6,'left'],[5.3,'right']]){const b=group('t78-'+n+'-bridge',ground);b.userData.isHallAccessVerified=false;box('t78-bridge-deck',x,-.03,F+3.1,1.78,.18,4.12,concrete,b);fence('t78-bridge-handrail',x-.87,F+3.1,.055,4.1,b);fence('t78-bridge-handrail',x+.87,F+3.1,.055,4.1,b);}
 fence('t78-front-channel-fence',-.15,F+4.95,8.95,.055,ground);fence('t78-rear-channel-fence',-.15,F+1.35,8.95,.055,ground);
 const N=group('t78-neighbor');N.userData.isHall=false;if(context){box('t78-right-independent-white-tile-neighbor',10.1,0,0,5.85,11.6,D,'#c8c7b9',N);box('t78-neighbor-brown-stone-front',10.1,0,F+.08,5.85,4.35,.17,'#8c796d',N);for(let j=0;j<3;j++)pane('t78-neighbor-white-tile-window',10.1,5.1+j*1.85,F+.1,5.05,1.10,'#b7b8aa',6,N);box('t78-neighbor-door',10.5,.2,F+.18,1.2,2.35,.1,'#5f5b53',N);for(const x of [9.6,11.4])box('t78-neighbor-door-pillar',x,.2,F+.34,.18,2.55,.26,ivory,N);rod('t78-neighbor-pediment',[9.45,2.77,F+.5],[10.50,3.13,F+.5],.09,ivory,N);rod('t78-neighbor-pediment',[10.5,3.13,F+.5],[11.55,2.77,F+.5],.09,ivory,N);}
 const hist=group('t78-historic');hist.visible=false;hist.userData.date='2022-11';
 box('t78-historic-white-board',5.55,.35,F+.21,.82,2.07,.08,'#e7e6d9',hist);
 words('t78-historic-scripture','神愛世人',5.55,1.38,F+.263,.62,1.65,'#a43c37',hist,true);
 return {s}
}
