import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 66 uses the observed 10-lane signed public corner frontage, not the conflicting residential candidate',async()=>{
 const {s}=await build('taipei-sixtysix');assert.equal(s.userData.visibleLevels,4);assert.equal(s.userData.hallFloor,1);assert.equal(s.userData.otherAddressModeled,false);
 assert.equal(s.getObjectByName('t66-chinese-name').userData.text,'台北市召會六十六會所');
 assert.equal(s.getObjectByName('t66-english-name').userData.text,'HALL 66 OF THE CHURCH IN TAIPEI');
 assert.ok(s.getObjectByName('t66-rounded-corner')&&s.getObjectByName('t66-announcement-board')&&s.getObjectByName('t66-pedestrian-door'));
 assert.ok(s.getObjectByName('t66-roof-metal-canopy'));assert.equal(s.getObjectByName('t66-neighbor-context'),undefined);
 assert.equal(s.getObjectByName('t66-shared-apartment-host').userData.isHall,false);
 assert.ok(new T.Box3().setFromObject(s).max.y>=12);
});
