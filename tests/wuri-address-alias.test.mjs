import hallRegistry from './hall-registry-expectations.json' with {type:'json'};
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {HALL_IDS,OLD_HALL,hallId} from '../functions/api/_lib/halls.js';
const old='120.6426455,24.1042354',current='120.6410593,24.1040476';
test('official 2013 door-number reorganization de-duplicates the physical map but preserves server IDs and history',()=>{
 const {halls,activeHalls,MODEL,DISPLAY_ALIAS,canonicalHallId}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,activeHalls,MODEL,DISPLAY_ALIAS,canonicalHallId}')();
 assert.equal(halls.length,hallRegistry.ids.length);assert.equal(activeHalls.length,hallRegistry.activeCount);
 assert.equal(DISPLAY_ALIAS[old],current);assert.equal(canonicalHallId(old),current);
 assert.ok(halls.some(h=>h.id===old));assert.ok(!activeHalls.some(h=>h.id===old));assert.ok(!MODEL[old]);
 const h=activeHalls.find(h=>h.id===current);assert.ok(h.names.includes('台中市召會烏日會所'));assert.match(h.addr[0],/105巷60號/);
 assert.equal(hallId(old),old);assert.equal(hallId(current),current);assert.equal(OLD_HALL[old],undefined);assert.ok(HALL_IDS.has(old));assert.ok(HALL_IDS.has(current));
});