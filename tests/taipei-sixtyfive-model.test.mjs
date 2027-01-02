import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 65 shares a 14F host, public 1/2F sign and both faces of left scripture blade',async()=>{
 const {s}=await build('taipei-sixtyfive');assert.equal(s.userData.registeredFloors,14);assert.deepEqual(s.userData.hallFloors,[1,2]);assert.equal(s.userData.publicEntranceVerified,false);
 assert.equal(s.getObjectByName('t65-main-name').userData.text,'台北市召會第六十五會所');
 for(const n of ['t65-east-scripture','t65-west-scripture'])assert.equal(s.getObjectByName(n).userData.text,'神愛世人');
 const podium=s.getObjectByName('t65-podium');assert.ok(podium.position.y-podium.scale.y/2>=3.7,'podium must not occlude ground arcade');assert.ok(s.getObjectByName('t65-white-main-arch')&&s.getObjectByName('t65-hall-shutter'));
 assert.ok(s.getObjectByName('t65-blade').position.x<0);
 assert.equal(s.getObjectByName('t65-right-spa-context').userData.isHall,false);
 assert.equal(s.getObjectByName('t65-shared-host').userData.isHall,false);
 assert.ok(new T.Box3().setFromObject(s).max.y>=43);
});
