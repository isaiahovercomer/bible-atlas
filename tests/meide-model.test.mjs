import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Meide: two observed wide shutters, open historical glass doors, two-sided vertical sign, six levels, side wing and separate entrance',async()=>{
const {s}=await build('meide');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['md-verse','神愛世人'],['md-east-name','台中市召會'],['md-west-name','台中市召會'],['md-east-hall','美德會所'],['md-west-hall','美德會所']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['md-main-shutter','md-side-shutter','md-main-glass','md-side-glass','md-left-grille-door','md-striped-side-door','md-side-canopy','md-level-2','md-level-3','md-level-4','md-level-5','md-level-6','md-pitched-roof'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('md-roof-sign'),undefined);assert.equal(f('md-neighbor-context'),undefined);
const id='120.6769514,24.1581575';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.676934,24.158161]);assert.equal(atlas.meide.n,6);assert.equal(atlas.meide.angle,180);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-meide.webp?v=26');assert.ok(MODEL[id].note.includes('2025年10月'));assert.ok(MODEL[id].note.includes('2022年3月'));
});
