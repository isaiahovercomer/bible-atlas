import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {plotContains} from '../scripts/lamp/plot.js';
test('estimated Lequn L-shaped plot excludes neighboring notch and preserves map ID',()=>{
 const {halls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL}')();const id='120.6699722,24.1367987';const m=MODEL[id];assert.equal(halls.find(h=>h.id===id).model,'lequn');assert.equal(m.angle,0);assert.ok(m.plot?.length>=7);
 assert.ok(plotContains(m.plot,-7,4.8,0)); // near corner
 assert.equal(plotContains(m.plot,-31.04,4.84,0),false); // in the L-notch, not a hall
 assert.equal(plotContains(m.plot,4,0,1),false); // beyond building, leave other mapped features
 assert.equal(plotContains(m.plot,-3.25,2.5,0.1),true); // margin carries a boundary point
});