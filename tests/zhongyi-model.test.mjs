import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Zhongyi has the observed multi-bay recessed facade, offset entry and independent retractable/pedestrian gates',async()=>{
 const {s}=await build('zy');s.updateMatrixWorld(true);
 const front=s.getObjectByName('zy-front-wing');assert.ok(front?.isGroup,'missing observed facade');
 assert.equal(front.children.filter(x=>x.name==='zy-window-bay').length,24,'three rows of eight recessed bays');
 const entry=s.getObjectByName('zy-entry');assert.ok(entry?.isGroup);assert.ok(entry.position.x<0,'entry is left of building centre');
 assert.equal(entry.children.filter(x=>x.name==='zy-entry-door').length,4);
 for(const pier of front.children.filter(x=>x.name==='zy-front-pier'&&Math.abs(x.position.x-entry.position.x)<3.35)){assert.ok(new T.Box3().setFromObject(pier).min.y>=3.05,'no column may pass through the four glass doors')}
 assert.equal(s.getObjectByName('zy-hall-label').userData.text,'臺北市召會');
 assert.equal(s.getObjectByName('zy-hall-subtitle').userData.text,'第六十聚會所');
 const vehicle=s.getObjectByName('zy-retractable-gate'),ped=s.getObjectByName('zy-pedestrian-gate');assert.ok(vehicle?.isGroup&&ped?.isGroup);
 assert.ok(vehicle.children.length>20&&vehicle.position.z>entry.position.z&&ped.position.x<vehicle.position.x);
 assert.ok(s.getObjectByName('zy-roof-canopy')?.isGroup);
 assert.equal(s.getObjectByName('zy-roof-canopy').children.filter(x=>x.name==='zy-roof-dark-segment').length,16);
 assert.equal(vehicle.children.filter(x=>x.name==='zy-gate-rounded-loop').length,14);
 assert.equal(s.getObjectByName('zy-neighbor-context'),undefined);
});