import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Qingshui 31 single narrow facade, three enclosed levels and open rooftop, red-white sign on both sides, green canopy and separate neighbors',async()=>{
const {s}=await build('qingshui');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['qs-roof-verse','神愛世人'],['qs-east-name','台中市召會'],['qs-west-name','台中市召會'],['qs-east-hall','清水會所'],['qs-west-hall','清水會所'],['qs-address','31']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['qs-green-awning','qs-dark-entry','qs-perforated-shutter','qs-roof-shelter','qs-level-2-window','qs-level-3-window','qs-ac-3','qs-rosette'])assert.ok(f(n),n);
assert.equal(f('qs-neighbor-context'),undefined);assert.equal(f('qs-red-lantern'),undefined);
const id='120.5759296,24.2658624';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.575911,24.265824]);assert.equal(atlas.qingshui.n,3);assert.equal(atlas.qingshui.angle,160);assert.ok(atlas.qingshui.w<6);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-qingshui.webp?v=26');assert.ok(MODEL[id].note.includes('2024年9月'));assert.ok(MODEL[id].note.includes('29、33'));
});
