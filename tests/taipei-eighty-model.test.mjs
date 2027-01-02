import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 80 differentiates the 2F sign and curved bays from the common ground door and historical projecting board',async()=>{
 const {s}=await build('taipei-eighty');const o=n=>s.getObjectByName(n);
 assert.equal(s.userData.hallFloor,2);assert.equal(s.userData.exactEntranceVerified,false);assert.equal(s.userData.roofScriptureVerified,false);
 assert.equal(o('t80-shared-building').userData.isHall,false);assert.equal(o('t80-common-door').userData.isHallAccessVerified,false);
 assert.equal(o('t80-sign-left').userData.text,'台北市召會');assert.equal(o('t80-sign-right').userData.text,'第八十聚會所');assert.ok(o('t80-curved-bay')&&o('t80-2f-curtained-window')&&o('t80-gray-marquee')&&o('t80-dark-storefront'));
 assert.equal(o('t80-historical-board').visible,false);assert.equal(o('t80-historical-board').userData.textVerified,false);
});
