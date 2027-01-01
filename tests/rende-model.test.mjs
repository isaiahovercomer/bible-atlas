import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Rende models only number 60, the upper canopy name and lower scripture sign, separate outside staircase and bow grille',async()=>{
 const {s}=await build('rende');const steps=[];s.traverse(o=>{if(o.name==='rd-stair-step')steps.push(o)});
 assert.ok(steps.length>=12);assert.equal(s.getObjectByName('rd-canopy-name')?.userData.text,'台中市召會');
 assert.equal(s.getObjectByName('rd-canopy-hall')?.userData.text,'仁德會所');assert.equal(s.getObjectByName('rd-lower-sign')?.userData.text,'神愛世人');
 assert.equal(s.getObjectByName('rd-door-address')?.userData.text,'60');assert.ok(s.getObjectByName('rd-bow-window'));assert.ok(s.getObjectByName('rd-arched-canopy'));assert.equal(s.getObjectByName('rd-context'),undefined);
});