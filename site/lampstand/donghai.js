import * as T from '../vendor/three/three.module.min.js'
// The seven-storey volume is distinct from the adjacent caged windows visible along the lane.
// All dimensions except the floor count are estimates. No assumed B1 stair location.
export function donghai(interior=false){
 const s=new T.Group(),cube=new T.BoxGeometry(),inst=new Map(),v=new T.Object3D(),mats=[]
 function box(x,y,z,w,h,d,tint,rz=0){
  v.position.set(x,y+h/2,z);v.scale.set(w,h,d);v.rotation.set(0,0,rz);v.updateMatrix()
  if(!inst.has(tint))inst.set(tint,[])
  inst.get(tint).push(v.matrix.clone())
 }
 function mesh(geometry,x,y,z,tint,lit=false){
  const m=new T.Mesh(geometry,lit?new T.MeshBasicMaterial({color:tint}):new T.MeshStandardMaterial({color:tint,side:T.DoubleSide}))
  m.position.set(x,y,z);s.add(m);return m
 }
 const steel='#485453',light='#ecede4',pane='#3a5058',rose='#ca9990',tile='#d8aca5',white='#f5efe3'
 function fan(x,y,z,r){
  mesh(new T.CircleGeometry(r,28),x,y,z,'#56605e')
  for(let i=-4;i<5;i++)box(x,y+i*r/5,z+.012,2*Math.sqrt(r*r-(i*r/5)**2),.012,.012,'#d1ccc1')
  mesh(new T.CircleGeometry(.18*r,12),x,y,z+.025,'#c4c4b7')
 }
 function ac(x,y,z){
  box(x,y,z,.88,.61,.45,'#ede9d9')
  box(x,y-.063,z,.97,.055,.58,steel)
  fan(x-.12,y+.3,z+.234,.242)
  for(let i=0;i<5;i++)box(x+.27,y+.16+i*.055,z+.238,.21,.013,.01,'#98978e')
 }
 function windowBay(x,y,z,w,h,grill){
  box(x,y,z,w,h,.13,pane)
  for(let dx of [-w/2,0,w/2])box(x+dx,y,z+.074,.05,h,.085,light)
  for(let dy of [0,h*.74,h])box(x,y+dy,z+.08,w+.09,.042,.07,light)
  if(grill){
   for(let j=0;j<=w/.155;j++)box(x-w/2+j*.155,y,z+.36,.029,h,.036,grill)
   for(let f of [0,.21,.78,1])box(x,y+f*h,z+.37,w+.05,.055,.045,grill)
   for(let dx of [-w/2,w/2])for(let dy of [0,h])box(x+dx,y+dy,z+.21,.045,.055,.36,grill)
  }
 }

 // The entrance was independently checked in the December 2025 street panorama.
 // Signs are re-drawn as geometry and text, not sourced image textures; dimensions remain estimates.
 function streetSign(name,lines,x,y,z,w,h,rotation,vertical,parent=s){
  let material=new T.MeshStandardMaterial({color:'#f9f5ec',roughness:.8,side:T.DoubleSide})
  if(typeof document!=='undefined'){
   const c=document.createElement('canvas');c.width=vertical?360:1536;c.height=vertical?1536:416;
   const g=c.getContext('2d');g.fillStyle='#f8f2e8';g.fillRect(0,0,c.width,c.height)
   g.strokeStyle='#b33e36';g.lineWidth=16;g.strokeRect(8,8,c.width-16,c.height-16)
   const font=' "DFKai-SB","AR PL UKai TW","Noto Serif TC","Noto Serif CJK TC",serif'
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b33e36'
   if(vertical){
    g.font='bold 194px'+font;
    Array.from(lines[0]).forEach((ch,i)=>g.fillText(ch,c.width/2,130+213*i,280))
    g.fillRect(8,1160,c.width-16,368);g.fillStyle='#f8f2e8';g.font='bold 78px'+font;
    g.fillText('東海',180,1261,310);g.fillText('會所',180,1388,310)
   }else{
    g.font='bold 220px'+font;Array.from(lines[0]).forEach((ch,i)=>g.fillText(ch,218+i*365,145,310));
    g.fillRect(90,272,1356,7);g.font='bold 78px'+font;g.fillText(lines[1].split(' ')[0],420,343,690);g.fillText(lines[1].split(' ')[1],1110,343,600)
   }
   const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;material=new T.MeshStandardMaterial({map:tex,roughness:.86,side:T.DoubleSide})
  }
  const face=new T.Mesh(new T.PlaneGeometry(w,h),material)
  face.name=name;face.userData.lines=lines;face.position.set(x,y,z);face.rotation.y=rotation;parent.add(face)
  const frame=new T.Mesh(new T.BoxGeometry(w+.035,h+.035,.12),new T.MeshStandardMaterial({color:'#a83d34',roughness:.78}))
  frame.position.copy(face.position);frame.rotation.y=rotation;frame.position.x-=Math.sin(rotation)*.10;frame.position.z-=Math.cos(rotation)*.10;parent.add(frame)
  return face
 }
 function entranceLeaf(name,x,z,parent=s){
  const g=new T.Group();g.name=name;g.position.set(x,0,z)
  const silver=new T.MeshStandardMaterial({color:'#9c9c90',roughness:.45,metalness:.42}),dark=new T.MeshStandardMaterial({color:'#333632',roughness:.9})
  function member(w,h,d,x,y,z,mat=silver){
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m)
  }
  member(1.87,2.47,.08,0,1.26,-.07,dark)
  for(const dx of [-.9,.9])member(.065,2.54,.12,dx,1.27,0)
  for(const dy of [.04,2.5])member(1.86,.068,.12,0,dy,0)
  for(let i=0;i<7;i++)member(.028,2.29,.035,-.78+i*.26,1.18,.055)
  for(let i=0;i<8;i++)member(1.75,.026,.04,0,.17+i*.27,.06)
  for(let i=0;i<5;i++){
   const a=-.78+i*.31;
   const arch=new T.CatmullRomCurve3([new T.Vector3(a,2.09,.08),new T.Vector3(a+.155,2.43,.08),new T.Vector3(a+.31,2.09,.08)])
   g.add(new T.Mesh(new T.TubeGeometry(arch,10,.016,4,false),silver))
  }
  member(.08,.19,.11,name.endsWith('left')?.73:-.73,1.07,.12)
  parent.add(g);return g
 }
 if(!interior){
  // Rose-tiled block and set-back entrance under the curved, pale green canopy.
  box(1.6,3.35,-1,13.2,19.45,15.8,tile)
  box(1.6,3.35,7.23,13.2,19.45,.84,tile)
  box(1.6,22.8,-1,13.48,.24,16.3,rose)
  for(let j=1;j<7;j++)box(1.6,j*3.24,7.7,13.25,.16,.04,'#f3e9dc')
  box(3.1,23,-2,5.7,2.38,6.5,'#d0aaa1')
  box(3.1,25.38,-2,6,.17,6.8,light)
  for(let j=0;j<110;j++)box(1.6,3.4+j*.176,7.66,13.2,.012,.016,'#ae817d')
  for(let j=0;j<=52;j++)box(-5+j*.253,3.38,7.66,.012,19.42,.017,'#ba918e')
  for(let j=0;j<7;j++){
   const y=j*3.24
   for(let z=-6;z<6;z+=4){
    box(8.24,y+1,z,.15,1.42,2.14,pane)
    box(8.34,y+.92,z,.26,.09,2.32,white)
    box(8.33,y+1,z,.08,1.4,.065,light)
   }
   if(!j)continue
   windowBay(-2.6,y+1.12,7.73,2.52,1.22)
   windowBay(.91,y+1.12,7.73,1.5,1.22)
   windowBay(5.6,y+.89,7.73,3.07,1.62)
   if([2,4,5].includes(j)){
    box(5.6,y+2.6,8.14,3.34,.105,1.07,j===2?'#9a6456':'#78a36e')
    for(let x of [4.12,7.08])box(x,y+2.34,8.16,.045,.37,.75,steel)
   }
   if(j===4||j===2||j===5)ac(3.31,y+.32,8.05)
   box(1.6,y+.07,7.69,13.25,.06,.08,'#bc9389')
  }
  // Chamfered public corner entrance, backed by two perpendicular street faces.
  // Local x runs along the diagonal; local +z faces out to the intersection.
  const footprint=new T.Shape()
  footprint.moveTo(-5,-8.9);footprint.lineTo(8.2,-8.9);footprint.lineTo(8.2,7.8)
  footprint.lineTo(-.55,7.8);footprint.lineTo(-2.9,10.15);footprint.lineTo(-7.35,5.7);footprint.lineTo(-5,3.35)
  // Left-lane garage (owner correction); dimensions and depth are visual estimates.
  // A real recess in the ground floor, not a dark rectangle on an opaque wall.
  footprint.lineTo(-5,-3.65);footprint.lineTo(-2.48,-3.65);footprint.lineTo(-2.48,-7.85);footprint.lineTo(-5,-7.85);footprint.closePath()
  const lowGeom=new T.ExtrudeGeometry(footprint,{depth:2.68,bevelEnabled:false})
  lowGeom.rotateX(Math.PI/2);lowGeom.translate(0,2.68,0)
  const lower=mesh(lowGeom,0,0,0,tile);lower.name='donghai-chamfer-ground'
  // Continue the complete ground floor above the vehicle opening.
  const lintelShape=new T.Shape()
  lintelShape.moveTo(-5,-8.9);lintelShape.lineTo(8.2,-8.9);lintelShape.lineTo(8.2,7.8)
  lintelShape.lineTo(-.55,7.8);lintelShape.lineTo(-2.9,10.15);lintelShape.lineTo(-7.35,5.7);lintelShape.lineTo(-5,3.35);lintelShape.closePath()
  const lintelGeometry=new T.ExtrudeGeometry(lintelShape,{depth:.67,bevelEnabled:false})
  lintelGeometry.rotateX(Math.PI/2);lintelGeometry.translate(0,3.35,0)
  mesh(lintelGeometry,0,0,0,tile).name='donghai-continuous-ground-lintel'
  const garage=new T.Group();garage.name='donghai-left-garage';garage.position.set(-5.04,0,-5.75);s.add(garage)
  function garagePart(name,x,y,z,w,h,d,color){
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.86}));m.name=name;m.position.set(x,y+h/2,z);garage.add(m);return m
  }
  garagePart('garage-recess-floor',1.18,-.015,0,2.48,.055,4.12,'#aaa79f')
  garagePart('garage-shadowed-back',2.45,0,0,.075,2.68,4.12,'#54544f')
  for(const z of [-2.09,2.09])garagePart('garage-side-frame',-.005,0,z,.26,2.68,.20,'#b78979')
  garagePart('garage-lintel',-.04,2.62,0,.38,.30,4.35,'#aaa69d')
  garagePart('garage-driveway',-1.12,-.015,0,2.24,.055,4.18,'#a9a89f')
  // Low sliding window and brick planter observed along the left side close to the sign.
  const lowWindow=mesh(new T.BoxGeometry(.1,.89,2.9),-5.055,1.36,.85,pane);lowWindow.name='donghai-left-side-window'
  for(const z of [-.60,.85,2.30])box(-5.13,.90,z,.09,.94,.065,light)
  for(const y of [.90,1.83])box(-5.13,y,.85,.09,.055,2.98,light)
  const planter=mesh(new T.BoxGeometry(.52,.43,5.45),-5.39,.215,.25,'#b98071');planter.name='donghai-left-planter'
  for(let i=0;i<10;i++){const plant=mesh(new T.IcosahedronGeometry(.22+(i%3)*.035,1),-5.48,.54+(i%3)*.08,-2.18+i*.52,['#537147','#729450','#47704b'][i%3]);plant.scale.set(.9,1.3,1)}
  box(-5.06,2.15,.2,.10,.13,5.7,'#f3e9dc')
  const sideHood=mesh(new T.CylinderGeometry(.59,.59,3.15,22,1,true,0,Math.PI/2),-5.03,2.54,-2.05,'#9aafa1')
  sideHood.rotation.x=Math.PI/2;sideHood.rotation.z=Math.PI
  const corner=new T.Group();corner.name='donghai-street-corner';corner.position.set(-5.125,0,7.925);corner.rotation.y=-Math.PI/4;s.add(corner)
  function detail(name,x,y,z,w,h,d,color){
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.82}));m.name=name;m.position.set(x,y+h/2,z);corner.add(m);return m
  }
  // Pink tiled diagonal entrance surround, dark terracotta tile band and pale metal lintel.
  detail('corner-wall',0,0,.075,6.32,3.22,.16,'#bf9182')
  for(let i=0;i<22;i++)detail('corner-tile-vertical',-3.1+i*.295,0,.169,.013,3.22,.012,'#74594f')
  for(let i=0;i<17;i++)detail('corner-tile-horizontal',0,.04+i*.19,.17,6.3,.014,.012,'#74594f')
  detail('terracotta-band',0,2.65,.19,6.37,.46,.15,'#a55742')
  for(let i=0;i<24;i++)detail('terracotta-grout',-3.1+i*.27,2.65,.271,.014,.46,.012,'#513c37')
  for(let i=0;i<4;i++)detail('terracotta-grout-row',0,2.67+i*.13,.271,6.35,.014,.012,'#513c37')
  entranceLeaf('donghai-entrance-left',-.95,.29,corner)
  entranceLeaf('donghai-entrance-right',.95,.29,corner)
  detail('awning',0,2.54,.48,4.32,.24,.65,'#d7cebd')
  streetSign('donghai-street-sign-horizontal',['神愛世人','台中市召會 東海會所'],0,3.73,.56,6.45,1.65,0,false,corner)
  // Red short return panel is connected to the white horizontal sign; emblem not reproduced.
  detail('donghai-corner-sign-return',-3.23,2.905,.04,.13,1.65,1.17,'#b33e36')
  streetSign('donghai-street-sign-vertical',['台中市召會','東海會所'],-2.83,6.72,.68,1.08,4.74,-Math.PI/6,true,corner)
  for(let y of [5.18,8.2])detail('vertical-sign-bracket',-2.83,y,-.68,.10,.11,2.55,'#65625a')
  // Side wall: a smaller group of inset windows, cream horizontal bands and open lane.
  for(let j=0;j<110;j++)box(-5.014,3.4+j*.176,-2.45,.018,.012,12.6,'#ae817d')
  for(let j=0;j<=50;j++)box(-5.016,3.38,-8.75+j*.252,.02,19.42,.012,'#ba918e')
  for(let j=1;j<7;j++){
   const y=j*3.24;box(-5.025,y,-2.5,.04,.15,12.7,'#f3e9dc')
   for(let z of [-3.8,.7]){
    box(-5.05,y+1.05,z,.07,1.14,1.64,pane);box(-5.105,y+1.02,z,.055,.04,1.72,light)
    box(-5.105,y+1.03,z,.03,1.18,.05,light)
   }
  }
  // Front face begins to the right of the diagonal. Do not place a second entrance on the straight wall.
  box(3.82,0,7.7,8.75,3.34,.16,'#ad8175')
  windowBay(3.1,.63,7.81,5.56,2.15,'#a49882')
  for(let x of [1.13,5.91,7.88])box(x,0,7.84,.42,3.42,.38,rose)
  const canopy=new T.CylinderGeometry(.72,.72,5.2,26,1,true,0,Math.PI/2)
  const hood=mesh(canopy,5.15,2.58,7.84,'#98b097');hood.rotation.z=Math.PI/2
  for(let i=0;i<5;i++)mesh(new T.TorusGeometry(.73,.026,6,22,Math.PI/2),2.6+i*1.28,2.58,7.84,steel).rotation.y=-Math.PI/2
  // Streets turn at the entrance, with a visible gap before the neighboring building.
  const street=(name,x,z,w,d,base=false)=>{const m=mesh(new T.BoxGeometry(w,.08,d),x,base?-.12:-.035,z,base?'#b2b0a5':'#727980');m.name=name;return m}
  street('donghai-street-base',-2.5,2,39,36,true)
  street('donghai-lane-front',1.45,13.2,31,6.1)
  street('donghai-lane-side',-10.3,1.4,5.9,28)
  street('donghai-intersection-corner',-9.0,12.0,9.7,8.5)
  box(2.75,.015,10.14,8.3,.065,.15,'#b84b40')
  box(-7.30,.015,.95,.15,.065,9.1,'#b84b40')
  box(-7.30,.015,-8.35,.15,.065,1.0,'#b84b40')
  // Red-painted curb delineates the chamfered public corner; it follows the face, not a guessed entry route.
  detail('corner-curb',0,-.025,.92,6.6,.075,.14,'#bc4a43')
  for(let x of [-2.5,2.5]){
   detail('planter',x,.015,.54,.5,.39,.42,'#a69075')
   for(let i=0;i<5;i++){const leaf=new T.Mesh(new T.IcosahedronGeometry(.16+i*.012),new T.MeshStandardMaterial({color:['#496340','#729450','#47704b'][i%3]}));leaf.position.set(x+(i%3-1)*.12,.45+i*.07,.55+Math.sin(i)*.12);corner.add(leaf)}
  }
  // Across the lane only: simplified context mass, explicitly not the hall.
  const neighbor=mesh(new T.BoxGeometry(5.3,15.82,10.5),-16.0,7.91,.5,'#d4c7b5');neighbor.name='donghai-neighbor-across-lane'
  for(let j=0;j<5;j++)for(let z of [-3,0,3]){
   box(-13.315,j*3.16+.94,z,.12,1.71,2.1,pane)
   box(-13.20,j*3.16+.94,z,.055,1.72,.05,light)
   for(let dz=-.9;dz<=.9;dz+=.18)box(-13.13,j*3.16+.94,z+dz,.035,1.72,.025,light)
  }
 }else{
  // Cutaway study of the room in the location photograph. No exterior route is implied.
  const wall='#ece2c9',leg='#657273',chair='#34404a'
  box(0,-.16,0,12.2,.16,9.3,'#c7bcad')
  for(let i=-9;i<=9;i++)for(let j=-7;j<=7;j++)box(i*.63,0,j*.61,.62,.01,.6,'#dad3c5')
  box(0,0,-4.6,12,3.28,.17,wall);box(-6,0,0,.17,3.28,9.3,wall)
  box(2.01,0,-4.47,3.18,2.6,.14,'#835d4f')
  for(let j=0;j<16;j++)box(.51+j*.2,0,-4.38,.016,2.6,.02,'#614741')
  box(2.02,2.53,-4.27,5.14,.16,.32,steel)
  box(2.02,2.49,-4.08,.58,.19,.045,'#54ce9b')
  for(let x of [-.33,4.31])fan(x,1.77,-4.36,.26)
  box(-5.88,1.06,-1.37,.09,1.78,3.43,'#fcf8e6')
  box(-5.8,2.86,-1.37,.16,.08,3.6,steel)
  box(-3.14,.04,-4.12,1.68,1.46,.57,'#5c6a76')
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){
   const x=-3.83+col*3.36,z=-2.36+row*2.56
   box(x,.738,z,2.57,.072,.94,'#f9f6ef')
   for(let k of [-1,1]){
    for(let u of [-1,1])box(x+u*1.15,0,z+k*.35,.05,.74,.05,leg)
    for(let dx of [-.78,0,.78]){
     const xx=x+dx,zz=z+.73*k
     box(xx,.415,zz,.52,.064,.41,chair)
     box(xx,.59,zz+.21*k,.49,.3,.065,chair)
     for(let u of [-1,1])for(let f of [-1,1])box(xx+u*.205,0,zz+f*.175,.033,.42,.033,leg)
    }
   }
  }
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
   const x=4.55+i*.53,z=-2.7+j*.88
   box(x,.41,z,.46,.06,.4,chair);box(x,.5,z-.18,.45,.32,.065,chair)
   for(let dx of [-.17,.17])for(let dz of [-.15,.15])box(x+dx,.01,z+dz,.035,.41,.035,leg)
  }

 }
 for(const [color,ms] of inst){
  const mat=new T.MeshStandardMaterial({color,roughness:.8})
  const part=new T.InstancedMesh(cube,mat,ms.length)
  ms.forEach((m,i)=>part.setMatrixAt(i,m));part.castShadow=part.receiveShadow=true;s.add(part)
  if(color===pane)mats.push(mat)
 }
 return {s,mats}
}
