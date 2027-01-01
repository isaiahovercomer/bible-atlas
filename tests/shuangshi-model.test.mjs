import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Shuangshi corner: roof verse, chamfer name, park-side verse, both projecting sign faces, curved balconies and four levels',async()=>{
const {s}=await build('shuangshi');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['ss-roof-verse','神愛世人'],['ss-corner-name','台中市召會'],['ss-park-verse','主耶穌愛你'],['ss-nw-name','台中市召會'],['ss-se-name','台中市召會'],['ss-nw-hall','雙十會所'],['ss-se-hall','雙十會所']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['ss-chamfer-host','ss-corner-fascia','ss-left-fascia','ss-park-fascia','ss-left-shutter-1','ss-left-shutter-2','ss-corner-shutter-1','ss-corner-shutter-2','ss-park-glass-door','ss-curved-balcony-3','ss-curved-balcony-4','ss-corner-arch','ss-level-2','ss-level-3','ss-level-4'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('ss-neighbor-context'),undefined);
const id='120.6919564,24.1551672';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.691898,24.155190]);assert.equal(atlas.shuangshi.n,4);assert.equal(atlas.shuangshi.angle,-154);assert.equal(atlas.shuangshi.foot,null);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-shuangshi.webp?v=26');assert.ok(MODEL[id].note.includes('2025年12月'));assert.ok(MODEL[id].note.includes('主耶穌愛你'));
});
