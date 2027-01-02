import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 79 shows the street-facing B1 glass entry, blue-white name and scripture, separate external stair and historical projecting board',async()=>{
 const {s}=await build('taipei-seventynine');const o=n=>s.getObjectByName(n);
 assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.streetLevelEntranceVerified,true);assert.equal(s.userData.roofScriptureVerified,false);
 assert.equal(o('t79-shared-host').userData.isHall,false);assert.equal(o('t79-neighbor-external-stair').userData.isHall,false);
 assert.equal(o('t79-blue-scripture').userData.text,'神愛世人');assert.equal(o('t79-white-name').userData.text,'臺北市召會第79會所');assert.ok(o('t79-glass-door')&&o('t79-address-28')&&o('t79-left-ac')&&o('t79-right-lantern'));
 assert.equal(o('t79-historical-sideboard').visible,false);assert.equal(o('t79-historical-sideboard').userData.textVerified,false);
});
