import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Shizheng: 12-storey Cambridge shared building, red circular rooftop, vertical corner fins, ground tenant signs never marked as church or full 11F',async()=>{
const {s}=await build('shizheng');const f=n=>s.getObjectByName(n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.addressFloor,11);assert.equal(s.userData.unitVerified,false);
for(const n of ['sz-host-level-12','sz-front-ribbon-glass','sz-side-ribbon-glass','sz-left-tiled-tower','sz-corner-glass-fin','sz-corner-pointed-fin','sz-roof-round-cylinder','sz-red-round-roof','sz-roof-skylight','sz-roof-green-terrace','sz-roof-red-terrace','sz-public-lobby','sz-public-steps','sz-tenant-yellow-sign','sz-tenant-blue-corner-sign','sz-side-arcade'])assert.ok(f(n),n);
assert.equal(f('sz-11f-highlight'),undefined);assert.equal(f('sz-church-roof-sign'),undefined);assert.equal(f('sz-church-entry'),undefined);
const id='120.648819,24.1577399';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.648758,24.157652]);assert.equal(atlas.shizheng.n,12);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-shizheng.webp?v=27');assert.ok(MODEL[id].note.includes('11樓'));assert.ok(MODEL[id].note.includes('圓形'));
});
