import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Daya 171 corner exterior with actual two sign faces, curved scripture and alley entrance',async()=>{
const {s}=await build('daya');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['dy-sign-south-name','台中市召會'],['dy-sign-north-name','台中市召會'],['dy-sign-south-hall','大雅會所'],['dy-sign-north-hall','大雅會所'],['dy-side-verse','當信靠主耶穌，'],['dy-front-verse','你和你一家都必得救。'],['dy-door-number','171']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['dy-corner-tower','dy-front-balconies','dy-scripture-canopy','dy-alley-curtain-windows','dy-front-roller-shutter','dy-alley-shutter','dy-roof-arched-window','dy-sign-supports'])assert.ok(f(n),n);
assert.equal(f('dy-neighbor-context'),undefined);
const id='120.6469432,24.2185557';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.6468702,24.218528]);
assert.equal(atlas.daya.n,4);assert.equal(atlas.daya.angle,113);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-daya.webp?v=2');assert.ok(MODEL[id].note.includes('2025年11月'));assert.ok(MODEL[id].note.includes('169巷'));
});