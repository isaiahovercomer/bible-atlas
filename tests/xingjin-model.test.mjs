import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Xingjin 72 5F: seven-level shared host, red-white projecting sign both faces, separate street shops and side canopy',async()=>{
const {s}=await build('xingjin');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['xg-west-name','台中市召會'],['xg-east-name','台中市召會'],['xg-west-hall','興進會所'],['xg-east-hall','興進會所'],['xg-west-floor','5F'],['xg-east-floor','5F'],['xg-roof-host-name','興進龍庭'],['xg-farm-name','台中地區農會'],['xg-tea-name','喫茶小舖']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['xg-upper-green-canopy','xg-lower-green-canopy','xg-west-side-shutter','xg-side-arc-canopy','xg-level-7','xg-roof-parapet','xg-corner-bay','xg-recessed-front-access'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.meetingFloor,5);assert.equal(s.userData.unitVerified,false);assert.equal(f('xg-tea-store').userData.isHall,false);assert.equal(f('xg-farm-store').userData.isHall,false);assert.equal(f('xg-gold-floor-band'),undefined);assert.equal(f('xg-roof-church-sign'),undefined);
const id='120.6970504,24.1556883';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.697091,24.155767]);assert.equal(atlas.xingjin.n,7);assert.equal(atlas.xingjin.angle,0);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-xingjin.webp?v=2');assert.ok(MODEL[id].note.includes('2025年12月'));assert.ok(MODEL[id].note.includes('2019年9月'));
});
