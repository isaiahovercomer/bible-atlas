import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Yuying public 9F address in 16-floor shared Garden City, no whole-floor highlight or false church signage',async()=>{
 const {s,mats}=await build('yuying');const f=n=>s.getObjectByName(n);assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.meetingFloor,9);assert.equal(s.userData.unitVerified,false);assert.equal(mats.length,0);
 for(const n of ['yy-courtyard-host','yy-pink-tile-facades','yy-stone-podium','yy-arched-entry','yy-circular-window','yy-central-pillar','yy-glazed-entry','yy-damaged-unrelated-sign-frame'])assert.ok(f(n),n);
 assert.equal(f('yy-public-name-left').userData.text,'城園花');assert.equal(f('yy-public-name-right').userData.text,'甲大');assert.equal(f('yy-church-sign'),undefined);assert.equal(f('yy-ninth-floor-highlight'),undefined);
 const id='120.619244,24.354354';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.619307,24.354288]);assert.equal(atlas.yuying.n,16);assert.equal(atlas.yuying.foot.rings.length,2);assert.equal(atlas.yuying.foot.h,59);
 const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-yuying.webp?v=27');assert.ok(MODEL[id].note.includes('2026年5月'));assert.ok(MODEL[id].note.includes('不把整棟或整層當作會所'));
 assert.match(fs.readFileSync(new URL('../site/lampstand/gallery.html',import.meta.url),'utf8'),/<article id="yuying" data-halls="22"/);
});
