import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Sanguang verified signed bay, two-sided horizontal projecting sign, closed 2025 shutter and 2018 glass door, ramp and adjacent bay distinct',async()=>{
const {s}=await build('sanguang');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['sg-verse','神愛世人'],['sg-nw-name','台中市召會'],['sg-se-name','台中市召會'],['sg-nw-hall','三光會所'],['sg-se-hall','三光會所']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['sg-main-shutter','sg-narrow-shutter','sg-historical-glass-door','sg-green-ramp','sg-ramp-rails','sg-flat-awning','sg-right-neighbor-shutter','sg-second-louver','sg-level-5','sg-roof-metal'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('sg-right-neighbor').userData.isHall,false);assert.equal(f('sg-roof-sign'),undefined);assert.equal(f('sg-neighbor-68'),undefined);
const id='120.6992287,24.1687346';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.6992409,24.1687978]);assert.equal(atlas.sanguang.n,5);assert.equal(atlas.sanguang.angle,-30);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-sanguang.webp?v=26');assert.ok(MODEL[id].note.includes('市府地標'));assert.ok(MODEL[id].note.includes('2018年4月'));
});
