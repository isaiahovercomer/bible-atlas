import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Shalu 203 actual five visible levels and taller open-sided tower, dual white calligraphy signs and distinct access',async()=>{
const {s}=await build('shalu');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['slu-north-name','台中市召會'],['slu-north-hall','沙鹿會所'],['slu-east-verse','神愛世人'],['slu-address','203']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['slu-north-sign','slu-east-sign','slu-open-tower','slu-roof-rail','slu-front-balconies','slu-front-ramp','slu-left-canopy','slu-main-entry','slu-ground-glazing','slu-forecourt-planters'])assert.ok(f(n),n);
assert.equal(f('slu-neighbor-context'),undefined);
const id='120.5777351,24.2146698';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.577749,24.214610]);assert.equal(atlas.shalu.n,5);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-shalu.webp?v=2');assert.ok(MODEL[id].note.includes('平等十二街122號'));assert.ok(MODEL[id].note.includes('2026年1月'));assert.notEqual(MODEL[id].status,'address-unverified');
});
