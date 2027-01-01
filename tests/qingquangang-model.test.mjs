import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Qingquangang signed compound, separate garage, two dated gate sign states, mountain-roof hall and RTL wall scripture',async()=>{
const {s}=await build('qingquangang');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['qg-gold-roof-name','耶穌是主'],['qg-gate-vertical-name','台中市召會清泉崗會所'],['qg-history-verse','神愛世人'],['qg-garage-label','車庫'],['qg-wall-main-verse','當信靠主耶穌，你和你一家都必得救。'],['qg-wall-left-verse','你當豫備迎見神'],['qg-address','1']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['qg-gate-circles','qg-garage-gate','qg-front-red-wall','qg-low-gable-hall','qg-gold-letter-building','qg-right-roof-context','qg-current-blank-sign'])assert.ok(f(n),n);
assert.equal(f('qg-history-sign').visible,false);assert.equal(f('qg-wall-main-verse').userData.rtl,true);assert.equal(f('qg-neighbor-context'),undefined);
const id='120.6226471,24.2357442';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.622740,24.235824]);assert.equal(atlas.qingquangang.angle,-115);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-qingquangang.webp?v=2');assert.ok(MODEL[id].note.includes('2025年12月'));assert.ok(MODEL[id].note.includes('2023年5月'));
});