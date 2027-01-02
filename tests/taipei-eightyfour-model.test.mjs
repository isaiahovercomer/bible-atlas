import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 84 models the verified 16B pavilion, dual-face sign and observed entrance stair separately from shared residential host',async()=>{
 const {s}=await build('taipei-eightyfour');const o=n=>s.getObjectByName(n);
 assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.entranceVerified,true);assert.equal(s.userData.interiorLayoutVerified,false);assert.equal(s.userData.roofScriptureVerified,false);
 assert.equal(o('t84-front-name').userData.text,'台北市召會');assert.equal(o('t84-front-english').userData.text,'The Church in Taipei Hall 84');assert.equal(o('t84-side-scripture').userData.text,'神愛世人');
 assert.ok(o('t84-address-16b')&&o('t84-glass-canopy')&&o('t84-clear-glass-entry')&&o('t84-entry-stair-visible')&&o('t84-wood-wall-scripture'));
 assert.equal(o('t84-shared-host').userData.isHall,false);assert.equal(o('t84-west-common-door').userData.isHallAccessVerified,false);
});
