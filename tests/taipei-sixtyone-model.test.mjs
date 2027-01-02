import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../site/vendor/three/three.module.min.js';
import {build} from '../site/lampstand/models18.js';
test('Taipei 61 preserves the B1 hall identity apart from the 14-floor mixed-use host',async()=>{
 const {s}=await build('taipei-sixtyone');s.updateMatrixWorld(true);
 assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.registeredFloors,14);
 assert.equal(s.userData.publicEntranceVerified,false);
 const host=s.getObjectByName('t61-shared-host');assert.equal(host.userData.isHall,false);
 assert.ok(s.getObjectByName('t61-brick-spine')&&s.getObjectByName('t61-curved-glass-blocks'));
 const signs=s.getObjectByName('t61-bifacial-scripture-sign');assert.ok(signs);
 assert.equal(s.getObjectByName('t61-scripture-east').userData.text,'耶穌是主');
 assert.equal(s.getObjectByName('t61-front-name').userData.text,'台北市召會');
 assert.ok(s.getObjectByName('t61-shop-context').userData.isHall===false);
 const b=new T.Box3().setFromObject(s);assert.ok(b.max.y>40&&b.max.y<60);
});
