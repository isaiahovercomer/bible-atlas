import * as T from '../vendor/three/three.module.min.js';
// 2026-11 南東路56號兩角度、2024-09全幅街景，2016官方歷史外觀不混入。
export function taoyuanFourteen(context=false){
 const s=new T.Group(),geo=new T.BoxGeometry(1,1,1),mats=new Map();
 s.userData={streetDate:'2026-11',wideReferenceDate:'2024-09',sharedHost:true,documentedFloors:7,meetingFloor:1,unitVerified:false,roofScriptureVerified:false,garageVerified:true,garageOwnershipVerified:false,interiorLayoutVerified:false,dimensionsEstimated:true,rampGradeEstimated:true};
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.90}));return mats.get(c)}
 function group(n,p=s){const q=new T.Group();q.name=n;p.add(q);return q}
 function box(n,x,y,z,w,h,d,c,p=s){const q=new T.Mesh(geo,mat(c));q.name=n;q.position.set(x,y+h/2,z);q.scale.set(w,h,d);p.add(q);return q}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat(c));q.name=n;q.position.copy(A.add(B).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(q);return q}
 function words(n,t,x,y,z,w,h,c,p=s,vertical=false,font='"BTM Kai","Microsoft JhengHei",serif'){let material=new T.MeshBasicMaterial({color:c});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.max(96,Math.round(w*650));cv.height=Math.max(96,Math.round(h*650));const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.font='bold '+Math.floor(Math.min(cv.width*(font.includes('Times New Roman')?1.75:.92)/(vertical?1:t.length),cv.height*(font.includes('Times New Roman')?.96:.88)/(vertical?t.length:1)))+'px '+font;if(vertical)Array.from(t).forEach((v,i)=>g.fillText(v,cv.width/2,(i+.5)*cv.height/t.length));else g.fillText(t,cv.width/2,cv.height/2,cv.width*.97);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;material=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});}const q=new T.Mesh(new T.PlaneGeometry(w,h),material);q.name=n;q.position.set(x,y,z);q.userData.text=t;p.add(q);return q}
 const D=14.5,F=D/2,W=21.6,H=22.9,cx=4.7,tile='#d0c9bb',cream='#d6d0c4',dark='#575653',green='#678979',glass='#77979c',silver='#a8a8a0',red='#b02c2a',shutter='#316e85',stone='#969b9a';
 const E=group('ty14-shared-host');E.userData={isHall:false,sharedHost:true,meetingFloor:1};
 function tiles(n,x,y,z,w,h,d,c,p=E){const q=box(n,x,y,z,w,h,d,c,p);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#706564';g.fillRect(0,0,64,64);g.fillStyle=c;for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++)g.fillRect(xx*16+1,yy*16+1,14,14);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,w*1.22),Math.max(1,h*1.22));q.material=new T.MeshStandardMaterial({map:tx,roughness:.95});}return q;}

 tiles('ty14-upper-envelope',cx,4.0,0,W,H-4.0,D,tile,E);
 tiles('ty14-back-lower-core',cx,0,-1.25,W,4.0,D-2.5,tile,E);
 const hall=group('ty14-visible-56-front',E);hall.userData={publicFacing:true,hallFloor:1,exactAreaUnverified:true};
 // First-floor white square tiles and two blue metal roll-down shutters.
 tiles('ty14-white-square-tile-front',.0,0,F-.17,12.2,4.05,.43,'#d9d6ca',hall);
 const shutters=group('ty14-blue-shutters',hall);
 for(const [name,x] of [['left',-3.2],['right',.25]]){box('ty14-blue-shutter-'+name,x,1.10,F+.09,3.42,2.63,.13,shutter,shutters);for(let j=0;j<29;j++){box('ty14-blue-horizontal-slat',x,1.11+j*.087,F+.17,3.37,.030,.035,j%5===0?'#2c5969':'#437b92',shutters)}for(let j=0;j<7;j++){box('ty14-shutter-upper-vent',x-1.46+j*.48,3.36,F+.184,.18,.10,.016,'#303b42',shutters)}}
 box('ty14-shutter-metal-center',-1.48,1.10,F+.21,.14,2.62,.14,'#537987',hall);
 box('ty14-dark-notice-top',-1.55,3.74,F+.16,3.7,.26,.11,'#434542',hall);
 box('ty14-right-silver-door',5.04,1.11,F+.12,1.03,2.58,.13,'#b1af9e',hall);for(const x of [4.49,5.59])box('ty14-human-door-jamb',x,1.11,F+.22,.07,2.62,.11,'#8b887d',hall);box('ty14-door-handle',4.66,2.25,F+.25,.065,.29,.07,'#535653',hall);
 box('ty14-address-white-blue-plaque',2.39,2.50,F+.15,.51,.25,.075,'#cee0e6',hall);words('ty14-doorplate','56',2.39,2.63,F+.20,.47,.21,'#376e96',hall,false,'"Arial",sans-serif');
 box('ty14-brown-mailbox',2.40,1.96,F+.22,.37,.41,.21,'#855541',hall);box('ty14-white-notice',3.06,2.02,F+.14,.64,.76,.07,'#d5dad8',hall);for(let j=0;j<5;j++)box('ty14-notice-lines',3.06,2.12+j*.12,F+.19,.48,.018,.02,'#8a98a2',hall);
 // Long modern white/red name sign and visible shallow gray awning.
 const banner=group('ty14-main-sign',hall);
 box('ty14-white-name-board',.0,4.0,F+.64,12.0,1.47,.18,'#e9e4dc',banner);words('ty14-name','桃園市召會十四會所',.57,4.73,F+.745,10.31,1.23,red,banner);
 const emblem=new T.Mesh(new T.RingGeometry(.42,.45,44),new T.MeshBasicMaterial({color:'#b4443b',side:T.DoubleSide}));emblem.name='ty14-red-round-emblem';emblem.position.set(-5.27,4.73,F+.75);banner.add(emblem);const inner=new T.Mesh(new T.RingGeometry(.29,.31,32),new T.MeshBasicMaterial({color:'#b4443b',side:T.DoubleSide}));inner.position.copy(emblem.position);inner.position.z+=.001;banner.add(inner);
 box('ty14-awning-corrugated-gray',0,3.92,F+.74,12.23,.15,1.54,'#96988c',banner);
 for(let j=0;j<24;j++)box('ty14-awning-rib',-5.9+j*.51,3.91,F+.76,.025,.035,1.52,'#6c706a',banner);
 for(const x of [-5.55,-.4,4.6,5.8]){rod('ty14-awning-diagonal-brace',[x,3.13,F+.22],[x,3.92,F+1.46],.059,'#666e6a',hall);}
 // Speckled concrete threshold and approximate two-run accessible ramp with
 // stainless rails. The streetview establishes geometry and location, not slope grade.
 box('ty14-gray-front-walkway',-.04,-.05,F+1.60,12.1,.10,3.65,'#858988',hall);const ramp=group('ty14-accessible-ramp',hall);ramp.userData={gradeEstimated:true,dimensionsEstimated:true};
 function rampSlab(n,x1,x2,y1,y2,z,w,p){const z0=z-w/2,z1=z+w/2;const positions=[x1,0,z0,x2,0,z0,x2,0,z1,x1,0,z1,x1,y1,z0,x2,y2,z0,x2,y2,z1,x1,y1,z1],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,5,1,0,4,5,1,6,2,1,5,6,2,7,3,2,6,7,3,4,0,3,7,4]);g.computeVertexNormals();const m=new T.Mesh(g,mat(stone));m.name=n;p.add(m);return m;}
 function railLine(n,x1,x2,y1,y2,z,p){for(const h of [.32,.61,.95])rod(n+'-horizontal',[x1,y1+h,z],[x2,y2+h,z],.034,silver,p);const num=Math.max(2,Math.round(Math.abs(x2-x1)/1.1));for(let j=0;j<=num;j++){const t=j/num,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;rod(n+'-post',[x,y,z],[x,y+.97,z],.041,silver,p);}}
 const low=group('ty14-ramp-lower',ramp),upper=group('ty14-ramp-upper',ramp);
 rampSlab('ty14-ramp-lower-slope',-3.55,3.25,.12,.62,F+2.40,1.27,low);
 railLine('ty14-ramp-street-rail',-3.55,3.25,.12,.62,F+3.07,low);railLine('ty14-ramp-middle-rail',-3.55,3.25,.12,.62,F+1.77,low);
 box('ty14-ramp-turn-landing',3.26,0,F+1.72,1.8,.62,2.65,low);
 rampSlab('ty14-ramp-upper-slope',-2.52,3.25,1.10,.62,F+1.03,1.28,upper);
 railLine('ty14-ramp-upper-inner-rail',-2.52,3.25,1.1,.62,F+.40,upper);
 railLine('ty14-ramp-upper-outer-rail',-2.52,3.25,1.10,.62,F+1.66,upper);
 box('ty14-ramp-left-upper-landing',-3.73,0,F+1.03,2.42,1.10,1.28,upper);
 railLine('ty14-upper-level-rail',-4.94,-2.52,1.10,1.10,F+.40,upper);railLine('ty14-upper-level-outer',-4.94,-2.52,1.10,1.10,F+1.66,upper);
 rampSlab('ty14-left-short-slope',-6.05,-4.94,.46,1.10,F+1.03,1.28,upper);railLine('ty14-left-short-rail',-6.05,-4.94,.46,1.10,F+.40,upper);
 box('ty14-silver-door-landing',5.04,0,F+.45,1.75,1.1,.9,hall);
 const steps=group('ty14-right-steps',hall);for(let i=0;i<5;i++){const h=.22*(i+1);box('ty14-speckled-gray-step',5.04,0,F+2.05-i*.36,1.72,h,.38,stone,steps);}
 for(const x of [4.17,5.91]){rod('ty14-stair-handrail',[x,.82,F+2.20],[x,2.05,F+.39],.047,silver,steps);for(let j=0;j<3;j++)rod('ty14-stair-post',[x,.18+j*.42,F+2.10-j*.70],[x,1.12+j*.42,F+2.10-j*.70],.035,silver,steps);}
 // Distinct common building passage and right business; do not treat as hall.
 const passage=group('ty14-right-passage',E);passage.userData={isHall:false,sharedAccess:true};
 tiles('ty14-passage-dividing-pillar',6.22,0,F-.03,.53,4.0,.7,tile,passage);
 box('ty14-passage-recessed-dark-door',7.24,.9,F-2.32,1.4,2.50,.09,'#55594f',passage);
 for(let j=0;j<9;j++)box('ty14-passage-door-grille',6.68+j*.14,2.08,F-2.24,.037,1.20,.035,'#a6aea9',passage);
 for(let i=0;i<5;i++)box('ty14-passage-steps',7.0,0,F+1.18-i*.32,1.55,.19*(i+1),.33,'#a69989',passage);
 const tok=group('ty14-tokuyo',E);tok.userData={isHall:false,publicBusiness:true};
 tiles('ty14-store-pillar',9.17,0,F-.03,.52,4.0,.7,tile,tok);tiles('ty14-store-end-pillar',15.25,0,F-.03,.50,4.0,.7,tile,tok);
 box('ty14-store-glass',12.18,.86,F-1.03,5.57,2.73,.10,'#7b9190',tok);for(const x of [9.40,11.18,13.12,14.98])box('ty14-store-window-frame',x,.88,F-.93,.08,2.68,.12,'#b8b2a4',tok);
 box('ty14-tokuyo-faded-orange-sign',12.2,3.75,F+.33,6.14,1.06,.27,'#cd9a89',tok);words('ty14-tokuyo-name','tokuyo',12.2,4.26,F+.49,5.42,.82,'#e2d1bb',tok,false,'"Arial",sans-serif');
 for(let i=0;i<4;i++)box('ty14-tokuyo-shop-step',12.1,0,F+1.87-i*.40,6.0,.21*(i+1),.41,'#b18e7b',tok);
 // Seven-storey host: pale tiles, charcoal horizontal seams and varied metal cages.
 function win(n,x,y,w,z,p,cage=false,roof=false){box(n+'-glass',x,y,z,w,1.28,.11,glass,p);for(let j=0;j<=Math.round(w/.60);j++)box(n+'-frame',x-w/2+j*w/Math.round(w/.60),y,z+.09,.05,1.28,.055,silver,p);box(n+'-sill',x,y,z+.15,w,.07,.22,'#938c7e',p);if(cage){for(let j=0;j<Math.round(w/.17);j++)box(n+'-outer-grille',x-w/2+j*.17,y,z+.44,.029,1.25,.055,silver,p);for(let j=0;j<4;j++)box(n+'-grille-cross',x,y+j*.40,z+.46,w,.035,.045,silver,p);if(roof)box(n+'-green-awning',x,y+1.31,z+.35,w+.13,.08,.78,green,p);}}
 const front=group('ty14-visible-upper-front',E);front.userData={isHall:false};
 // Storey 2 has a continuous row of windows above the modern sign, including red curtains.
 box('ty14-second-floor-canopy',.0,6.06,F+.40,11.2,.16,.95,cream,front);
 win('ty14-second-floor-blue-glazing',-1.4,5.50,7.5,F+.07,front,false);
 for(const x of [.7,2.2])box('ty14-visible-red-curtain',x,5.56,F+.14,.50,.91,.02,'#9a504f',front);
 for(const x of [-3.8,4.2,8.3,12.7])win('ty14-second-floor-context',x,5.45,2.6,F+.08,front,x>5,x>5);
 for(let f=3;f<=7;f++){const y=7.34+(f-3)*3.04,g=group('ty14-upper-floor-'+f,front);g.userData={isHall:false};
  tiles('ty14-dark-horizontal-floor-belt',cx,y-.18,F+.06,W,.37,.24,dark,g);
  for(const [x,w,i] of [[-4.70,1.9,0],[-1.45,2.05,1],[1.52,2.35,2],[4.65,2.65,3],[8.24,2.76,4],[12.6,2.55,5]]){
   win('ty14-outer-window-'+i,x,y+.53,w,F+.11,g,(f+i)%3!==1,(f+i)%3===0);
   if((f+i)%3===0)box('ty14-projecting-tile-sill',x,y+.39,F+.30,w+.12,.25,.54,cream,g);
  }
 }
 for(const x of [-5.75,3.12,7.15,11.1,15.20])tiles('ty14-protruding-upper-column',x,6.8,F+.10,.38,H-6.9,.39,cream,E);
 const side=group('ty14-left-public-side',E);side.position.x=-6.1;side.rotation.y=-Math.PI/2;
 for(let f=3;f<=7;f++){let y=7.34+(f-3)*3.04;tiles('ty14-side-dark-belt',0,y-.18,.06,D,.38,.18,dark,side);for(const x of [-4.1,2.5])win('ty14-side-window',x,y+.53,1.6,.09,side,true,f%2===0);}
 box('ty14-flat-roof-edge',cx,H-.12,0,W+.18,.25,D+.10,cream,E);
 const car=group('ty14-community-garage');car.userData={isHall:false,sharedContext:true,ownershipVerified:false};
 if(context){const gx=-9.65;box('ty14-garage-left-wall',-12.7,.0,-.6,.35,1.65,13.5,tile,car);box('ty14-garage-right-short-wall',-6.55,.0,3.15,.25,1.1,7.5,tile,car);box('ty14-garage-dark-open-mouth',gx,-.65,1.7,6.0,2.25,.13,'#454b46',car);box('ty14-garage-green-metal-cover',gx,1.8,1.55,6.25,1.6,.77,'#7b9a85',car);for(let i=0;i<26;i++)box('ty14-garage-metal-ribs',-12.62+i*.23,1.80,1.96,.027,1.57,.036,'#a2b4a2',car);const road=box('ty14-garage-downhill-visible-ramp',gx,-.20,4.1,5.8,.15,6.5,'#777b76',car);road.rotation.x=-.10;
  for(let i=0;i<12;i++)box('ty14-garage-safety-strip',-12.32+i*.49,.05,1.82,.23,.35,.035,i%2?'#544e43':'#c0a44b',car);}
 if(context){box('ty14-garage-apron',-9.6,-.16,8.1,6.30,.20,2.60,'#858982',car);box('ty14-garage-road-support',-9.65,-.66,4.45,5.80,.45,5.8,'#5a5d58',car);}
 // Single deterministic concrete texture for all visible stone ramp and steps.
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#909493';g.fillRect(0,0,128,128);let seed=14;for(let k=0;k<7000;k++){seed=(1664525*seed+1013904223)>>>0;const x=seed%128;seed=(1664525*seed+1013904223)>>>0;const y=(seed>>>8)%128;g.fillStyle=k%3===0?'#676b6a':k%3===1?'#acafac':'#818683';g.fillRect(x,y,1,1);}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);const cm=new T.MeshStandardMaterial({map:tx,color:'#d4d4d4',roughness:.96});s.traverse(o=>{if(o.isMesh&&(o.name.includes('ramp-')&&!/(rail|post)/.test(o.name)||o.name.includes('speckled-gray-step')||o.name==='ty14-silver-door-landing')){if(o.geometry===geo){o.material=cm;}}});}
 car.visible=false;
 return {s}
}
