import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 62 and 82 share one 2F host facade, with both observed projecting sign faces',async()=>{
 const {s}=await build('taipei-sixtytwo');assert.equal(s.userData.registeredFloors,12);assert.equal(s.userData.hallFloor,2);assert.equal(s.userData.unitVerified,false);assert.equal(s.userData.publicEntranceVerified,false);
 assert.equal(s.getObjectByName('t62-horizontal-church-name').userData.text,'台北市召會');assert.equal(s.getObjectByName('t62-horizontal-shared-number').userData.text,'第62/82聚會所');
 for(const n of ['t62-west-scripture','t62-east-scripture'])assert.equal(s.getObjectByName(n).userData.text,'神愛世人');
 assert.equal(s.getObjectByName('t62-host').userData.isHall,false);assert.equal(s.getObjectByName('t62-supermarket').userData.isHall,false);
 assert.ok(s.getObjectByName('t62-arched-window'));
 const b=new T.Box3().setFromObject(s);assert.ok(b.max.y>34&&b.max.y<45);
});
