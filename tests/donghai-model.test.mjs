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
  const a=new T.Box3().setFromObject(main).getSize(new T.Vector3());
  const b=new T.Box3().setFromObject(vertical).getSize(new T.Vector3());
  assert.ok(a.x>a.y*2 && b.y>b.z*2, 'horizontal and vertical aspect ratios do not match street evidence');
  assert.ok(main.position.z>7 && vertical.position.z>7,'signs must be mounted on the street side');
});
test('recognizable two-leaf entrance grilles are exposed below the horizontal sign',()=>{
  const s=exterior(), main=s.getObjectByName('donghai-street-sign-horizontal');
  const left=s.getObjectByName('donghai-entrance-left'),right=s.getObjectByName('donghai-entrance-right');
  assert.ok(left&&right,'missing one of the gate leaves');
  assert.ok(left.children.length>=12&&right.children.length>=12,'missing metal grille detail');
  const la=new T.Box3().setFromObject(left),ra=new T.Box3().setFromObject(right);
  assert.ok(la.max.x<=ra.min.x+.12,'leaves should not overlap');
  assert.ok(la.max.y<main.position.y && ra.max.y<main.position.y,'gate must sit below sign');
});
test('B1 cutaway does not display exterior signage or entrance geometry',()=>{
  const s=donghai(true).s;
  for(const n of ['donghai-street-sign-horizontal','donghai-street-sign-vertical','donghai-entrance-left','donghai-entrance-right'])assert.equal(s.getObjectByName(n),undefined);
});