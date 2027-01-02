import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei 67 shows all verified scripture and name signs, without including the adjacent restaurant as hall',async()=>{
 const {s}=await build('taipei-sixtyseven');assert.equal(s.userData.visibleLevels,4);assert.equal(s.userData.hallFloor,1);assert.equal(s.userData.unitBoundaryVerified,false);
 assert.equal(s.getObjectByName('t67-main-name').userData.text,'台北市召會第六十七會所');assert.equal(s.getObjectByName('t67-horizontal-scripture').userData.text,'神愛世人 耶穌是主');
 assert.equal(s.getObjectByName('t67-west-stacked-scripture').userData.text,'耶穌是主');assert.equal(s.getObjectByName('t67-east-stacked-scripture').userData.text,'神愛世人');
 assert.ok(s.getObjectByName('t67-center-projecting-name')&&s.getObjectByName('t67-silver-shutter')&&s.getObjectByName('t67-right-glass-entry'));
 assert.equal(s.getObjectByName('t67-neighbor-restaurant').userData.isHall,false);assert.equal(s.getObjectByName('t67-host').userData.isHall,false);
 s.updateMatrixWorld(true);const cageDepth=Math.max(...s.getObjectsByProperty('name','t67-balcony-guard').map(o=>new T.Box3().setFromObject(o).max.z));
 for(const name of ['t67-west-stacked-scripture','t67-east-stacked-scripture','t67-center-projecting-name']){const o=s.getObjectByName(name);assert.ok(new T.Box3().setFromObject(o).min.z>cageDepth, name+' is hidden behind balcony cage');}
 assert.ok(new T.Box3().setFromObject(s).max.y>=12);
});
