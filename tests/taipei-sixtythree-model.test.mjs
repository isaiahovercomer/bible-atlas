import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 63 is a ground frontage within a 7F host, with dated sign and separate unclassified shutter',async()=>{
 const {s}=await build('taipei-sixtythree');assert.equal(s.userData.registeredFloors,7);assert.equal(s.userData.hallFloor,1);assert.equal(s.userData.shutterUsageVerified,false);
 assert.equal(s.getObjectByName('t63-gold-church-name').userData.text,'台北市召會');assert.equal(s.getObjectByName('t63-gold-number').userData.text,'六十三會所');
 assert.equal(s.getObjectByName('t63-no-parking').userData.text,'請勿停車');assert.ok(s.getObjectByName('t63-green-arched-awning'));assert.ok(s.getObjectByName('t63-left-grid-glass'));
 assert.ok(s.getObjectByName('t63-right-shutter').position.x > s.getObjectByName('t63-left-grid-glass').position.x);
 assert.equal(s.getObjectByName('t63-shared-host').userData.isHall,false);const b=new T.Box3().setFromObject(s);assert.ok(b.max.y>18&&b.max.y<28)
});
