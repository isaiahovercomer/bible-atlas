import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 68: May 2026 corroborates the 2018 courtyard, gable and double-line illuminated name, not an entire residential block',async()=>{
 const {s}=await build('taipei-sixtyeight');assert.equal(s.userData.hallFloor,1);assert.equal(s.userData.unitBoundaryVerified,false);assert.equal(s.userData.latestPhoto,'2026-05');
 assert.equal(s.getObjectByName('t68-sign-top').userData.text,'台北市召會');assert.equal(s.getObjectByName('t68-sign-bottom').userData.text,'第六十八會所');
 for(const n of ['t68-green-gable','t68-silver-gate','t68-right-glass-entry','t68-long-right-canopy','t68-courtyard-planters'])assert.ok(s.getObjectByName(n),n);
 for(const n of ['t68-left-residential-context','t68-right-residential-context'])assert.equal(s.getObjectByName(n).userData.isHall,false);
 assert.equal(s.userData.roofScriptureVerified,false);
});
