import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Wuqi 25 rowhouse with dated two-sided sign, green glazed extension, split shutter and separate neighbors',async()=>{
const {s}=await build('wuqi');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['wq-front-verse','神愛世人'],['wq-current-east-name','台中市召會'],['wq-current-east-hall','梧棲會所'],['wq-historic-west-name','台中市召會'],['wq-address','25']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['wq-green-glazed-extension','wq-curved-ground-awning','wq-wide-shutter','wq-narrow-shutter','wq-balcony','wq-arch-window','wq-sign-rosette'])assert.ok(f(n),n);
assert.equal(f('wq-historic-west-sign').visible,false);assert.equal(f('wq-neighbor-context'),undefined);
const id='120.5337033,24.2473631';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.533712,24.247429]);assert.equal(atlas.wuqi.n,3);assert.match(fs.readFileSync(new URL("../site/lampstand/gallery.html",import.meta.url),"utf8"),/<article id="wuqi" data-halls="21"/);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-wuqi.webp?v=2');assert.ok(MODEL[id].note.includes('2024年9月'));assert.ok(MODEL[id].note.includes('23、27'));
});
