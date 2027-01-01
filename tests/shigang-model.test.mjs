import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Shigang documented historic storefront only; current meeting venue not inferred',async()=>{
const {s}=await build('shigang');const f=n=>s.getObjectByName(n);
assert.equal(f('sg-sign-name')?.userData.text,'台中市召會');assert.equal(f('sg-sign-hall')?.userData.text,'石岡會所');
for(const n of ['sg-tile-front','sg-corrugated-awning','sg-window-row','sg-roof-sign-frame','sg-shutter'])assert.ok(f(n),n);
assert.equal(f('sg-neighbor-context'),undefined);
const id='120.79595,24.273202';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.791719,24.272429]);
assert.equal(atlas.shigang.status,'historical');assert.equal(atlas.shigang.n,2);
const {halls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL}')();
assert.equal(MODEL[id].status,'historical');assert.equal(MODEL[id].img,'preview-shigang.webp?v=2');
assert.ok(halls.find(x=>x.id===id).addr[0].includes('817-3'));assert.ok(MODEL[id].note.includes('2017'));assert.ok(MODEL[id].note.includes('現行聚會地址待核'));
});