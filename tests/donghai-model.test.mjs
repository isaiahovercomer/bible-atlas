import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../site/vendor/three/three.module.min.js';
import { donghai } from '../site/lampstand/donghai.js';
const exterior=()=>donghai(false).s;
test('street-observed horizontal sign and perpendicular hanging sign are separate visible exterior meshes',()=>{
  const s=exterior();
  const main=s.getObjectByName('donghai-street-sign-horizontal');
  const vertical=s.getObjectByName('donghai-street-sign-vertical');
  assert.ok(main?.isMesh, 'missing horizontal facade sign');
  assert.ok(vertical?.isMesh, 'missing vertical projecting sign');
  assert.deepEqual(main.userData.lines,['神愛世人','台中市召會 東海會所']);
  assert.deepEqual(vertical.userData.lines,['台中市召會','東海會所']);
  const a=new T.Vector3(main.geometry.parameters.width,main.geometry.parameters.height,0);
  const b=new T.Vector3(vertical.geometry.parameters.width,vertical.geometry.parameters.height,0);
  assert.ok(a.x>a.y*2 && b.y>b.x*2, 'horizontal and vertical aspect ratios do not match street evidence');
  assert.ok(main.position.z>0 && vertical.position.z>0,'signs must project outward from the corner face');
});
test('recognizable two-leaf entrance grilles are exposed below the horizontal sign',()=>{
  const s=exterior(), main=s.getObjectByName('donghai-street-sign-horizontal');
  const left=s.getObjectByName('donghai-entrance-left'),right=s.getObjectByName('donghai-entrance-right');
  assert.ok(left&&right,'missing one of the gate leaves');
  assert.ok(left.children.length>=12&&right.children.length>=12,'missing metal grille detail');
  const la=new T.Box3().setFromObject(left),ra=new T.Box3().setFromObject(right);
  assert.ok(left.position.x<0&&right.position.x>0&&right.position.x-left.position.x>=1.85,'leaves must occupy distinct sides in the corner local frame');
  assert.ok(la.max.y<main.position.y && ra.max.y<main.position.y,'gate must sit below sign');
});
test('B1 cutaway does not display exterior signage or entrance geometry',()=>{
  const s=donghai(true).s;
  for(const n of ['donghai-street-sign-horizontal','donghai-street-sign-vertical','donghai-entrance-left','donghai-entrance-right'])assert.equal(s.getObjectByName(n),undefined);
});
test('entrance occupies the chamfered street corner with a coherent facade and two perpendicular roads',()=>{
  const s=exterior(),corner=s.getObjectByName('donghai-street-corner');
  assert.ok(corner?.isGroup,'entrance must belong to an actual angled corner volume, not flat facade');
  s.updateMatrixWorld(true);
  const normal=new T.Vector3(0,0,1).transformDirection(corner.matrixWorld);
  assert.ok(normal.x<-.45&&normal.z>.45,'corner normal must face both intersecting lanes');
  const wall=s.getObjectByName('donghai-chamfer-ground');
  assert.ok(wall?.isMesh,'lower storey requires chamfered ground volume');
  const geom=wall.geometry.attributes.position;
  let found=false;for(let i=0;i<geom.count;i++){const a=new T.Vector3().fromBufferAttribute(geom,i).applyMatrix4(wall.matrixWorld);if(Math.abs(a.x+5)<.15&&Math.abs(a.z-3.35)<.15)found=true;}
  assert.ok(found,'a chamfer endpoint must be part of the actual ground-storey footprint');
  for(const name of ['donghai-street-sign-horizontal','donghai-entrance-left','donghai-entrance-right'])assert.equal(s.getObjectByName(name).parent,corner,'sign and gate must share the corner local face');
  const red=s.getObjectByName('donghai-corner-sign-return');assert.ok(red?.isMesh,'red return panel must wrap the corner');
  for(const name of ['donghai-lane-front','donghai-lane-side'])assert.ok(s.getObjectByName(name)?.isMesh,'both street axes must exist');
  const neighbor=s.getObjectByName('donghai-neighbor-across-lane');assert.ok(neighbor?.isMesh,'neighbor must be separate across lane');
  assert.ok(new T.Box3().setFromObject(neighbor).max.x < -10,'neighbor must not be attached to corner');
});
test('the full horizontal sign projects outside the upper tower rather than clipping into it',()=>{
 const s=exterior(),sign=s.getObjectByName('donghai-street-sign-horizontal');s.updateMatrixWorld(true);
 for(let fraction=-.5;fraction<=.5;fraction+=.1){
  const p=sign.localToWorld(new T.Vector3(sign.geometry.parameters.width*fraction,0,0));
  assert.ok(p.x < -5.02 || p.z > 7.72, 'sign face is obscured by the rectangular upper tower');
 }
});
test('sign backing has enough surface separation to prevent distant-view z-fighting',()=>{
 const s=exterior(),sign=s.getObjectByName('donghai-street-sign-horizontal'),back=sign.parent.children.find(m=>m.geometry?.type==='BoxGeometry'&&Math.abs(m.geometry.parameters.width-sign.geometry.parameters.width)<.06&&Math.abs(m.geometry.parameters.height-sign.geometry.parameters.height)<.06);
 assert.ok(back?.isMesh);
 const normal=new T.Vector3(0,0,1).applyEuler(sign.rotation);
 const gap=sign.position.clone().sub(back.position).dot(normal)-back.geometry.parameters.depth/2;
 assert.ok(gap>=.025,'nearly coplanar sign and backing shimmer in street overview');
});
test('left lane has a recessed vehicle-width garage opening, not a painted solid wall',()=>{
 const s=exterior();s.updateMatrixWorld(true);
 const garage=s.getObjectByName('donghai-left-garage');
 assert.ok(garage?.isGroup,'missing left-side garage');
 const p=garage.getWorldPosition(new T.Vector3());
 assert.ok(p.x < -4.9 && p.z < 3.35);
 const ray=new T.Raycaster(new T.Vector3(-10,1.1,p.z),new T.Vector3(1,0,0),0,12);
 const first=ray.intersectObject(s,true).find(hit=>hit.point.x>=-5.2);
 assert.ok(first && first.point.x > -4,'garage must have a true recess through the exterior wall');
 const lintel=new T.Raycaster(new T.Vector3(-10,3.05,p.z+4.5),new T.Vector3(1,0,0),0,12).intersectObject(s,true).find(hit=>hit.point.x>=-5.2);
 assert.ok(lintel && lintel.point.x < -4.9,'upper ground floor must remain continuous next to garage');
 assert.ok(s.getObjectByName('donghai-left-planter')?.isMesh,'missing low planter along side wall');
 assert.ok(s.getObjectByName('donghai-left-side-window')?.isMesh,'missing observed low side window');
 assert.equal(donghai(true).s.getObjectByName('donghai-left-garage'),undefined);
});
