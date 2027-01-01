import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Jinping public 4F listing in one 14-storey renovated residential host; U outline, courtyard and garage, no invented hall frontage or floor',async()=>{
const {s}=await build('jinping');const f=n=>s.getObjectByName(n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(s.userData.addressFloor,4);assert.equal(s.userData.unitVerified,false);
for(const n of ['jp-u-shaped-host','jp-courtyard','jp-west-balcony-stack','jp-courtyard-north-face','jp-east-street-face','jp-vehicle-ramp','jp-roof','jp-level-14'])assert.ok(f(n),n);
assert.equal(f('jp-fake-hall-sign'),undefined);assert.equal(f('jp-floor-highlight'),undefined);
const id='120.6842719,24.1520726';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.684273,24.152077]);assert.equal(atlas.jinping.n,14);assert.equal(atlas.jinping.foot.rings[0].length,13);assert.ok(atlas.jinping.foot.h>=41);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-jinping.webp?v=27');assert.ok(MODEL[id].note.includes('14層'));assert.ok(MODEL[id].note.includes('戶別未核'));
});
