import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Dajia 197 single narrow four-level facade, metal roof top, both-side red signs, recessed entry and separate neighbors',async()=>{
const {s}=await build('dajia');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['dj-front-verse','神愛世人'],['dj-east-name','台中市召會'],['dj-west-name','台中市召會'],['dj-east-hall','大甲會所'],['dj-west-hall','大甲會所'],['dj-address','197']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['dj-blue-awning','dj-curtain-window','dj-recessed-door','dj-white-metal-upper','dj-level-2-window','dj-level-3-window','dj-green-mosaic-stripe','dj-rosette'])assert.ok(f(n),n);
assert.equal(f('dj-neighbor-context'),undefined);assert.equal(f('dj-roof-verse'),undefined);
const id='120.619272,24.345371';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.619304,24.345401]);assert.equal(atlas.dajia.n,4);assert.equal(atlas.dajia.angle,145);assert.ok(atlas.dajia.w<6);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-dajia.webp?v=26');assert.ok(MODEL[id].note.includes('2026年5月'));assert.ok(MODEL[id].note.includes('195、199'));
});
