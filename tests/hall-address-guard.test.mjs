import hallRegistry from './hall-registry-expectations.json' with {type:'json'};
import {hallSpot} from '../functions/api/_lib/halls.js';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import * as H from '../functions/api/_lib/halls.js';
import {createMockD1} from './mock_d1.mjs';import {onRequest as log} from '../functions/api/lamp/[[path]].js';import {onRequest as legacy} from '../functions/api/lampstand/visits.js';import {createSessionCookie,signToken} from '../functions/api/_lib/auth.js';import {today} from '../functions/api/_lib/lamp.js';
const history=['120.6855348,24.1417008','120.7190972,24.3027269','120.79595,24.273202','120.562839,24.1930949','120.6530758,24.3308053','120.5448611,24.2654113','120.664522,24.1815127','120.6930564,24.1619022','121.539538,25.291397','121.60141870454,25.056747526422'],alias='120.6426455,24.1042354',real='120.6410593,24.1040476',B='https://bible-timemap.pages.dev';
test('all marked historical/unverified and duplicate-display IDs remain readable but are ineligible for new visit/log; regular sites retain eligibility',()=>{
const {halls,activeHalls,MODEL,hallActionAllowed,visitHalls}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,activeHalls,MODEL,hallActionAllowed,visitHalls}')();
for(const k of [...history,alias]){assert.ok(H.HALL_IDS.has(k));assert.equal(H.hallId(k),k);assert.ok(halls.some(a=>a.id===k));assert.equal(H.hallActionAllowed(k),false);assert.equal(hallActionAllowed(k),false);assert.ok(!visitHalls.some(a=>a.id===k))}
for(const k of history){assert.ok(MODEL[k].page);assert.ok(activeHalls.some(a=>a.id===k))}
assert.equal(H.hallActionAllowed(real),true);assert.equal(hallActionAllowed(real),true);assert.ok(visitHalls.some(a=>a.id===real));assert.equal(visitHalls.length,hallRegistry.visitCount);
const legacySource=fs.readFileSync(new URL('../site/lampstand/halls.js',import.meta.url),'utf8');const legacyGuard=fs.readFileSync(new URL('../site/lampstand/game18.js',import.meta.url),'utf8').split('\n')[0];const oldHalls=new Function(legacySource+';'+legacyGuard+';return {halls,legacyHallActionAllowed}')();for(const k of [...history,alias])assert.equal(oldHalls.legacyHallActionAllowed(oldHalls.halls.find(a=>a.id===k)),false);assert.equal(oldHalls.legacyHallActionAllowed(oldHalls.halls.find(a=>a.id===real)),true)
});
test('mock authenticated normal and legacy endpoints reject new actions on blocked sites but preserve previous logs',async()=>{
const env={DB:createMockD1(),SESSION_SECRET:'test-btm-session-secret-at-least-32-chars-long!'},sql=env.DB.sqlite,now=new Date().toISOString();sql.prepare("INSERT INTO users (id,provider,provider_sub,display_name,created_at,last_login_at,last_active_at) VALUES ('guard','line','guard','Synthetic',?,?,?)").run(now,now,now);
const cookie=(await createSessionCookie({id:'guard',session_version:1},new Request(B),env)).split(';')[0];
const api=async(path,body)=>{const r=await log({env,params:{path:[path]},request:new Request(B+'/api/lamp/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:B,'Content-Type':'application/json'},body:body&&JSON.stringify(body)})});return [r.status,await r.json()]};
const old=async(body)=>{const r=await legacy({env,request:new Request(B+'/api/lampstand/visits',{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:B,'Content-Type':'application/json'},body:body&&JSON.stringify({account:'guard',...body})})});return [r.status,await r.json()]};
await api('me');for(const hall of [...history,alias])sql.prepare("INSERT INTO lamp_log VALUES ('guard',?,'2021-01-01','visit','')").run(hall);
for(const hall of [...history,alias]){
 for(const kind of ['visit','pray']){let [c,d]=await api('log',{hall,kind});assert.equal(c,400);assert.equal(d.error,'hall_address_unverified')}
 let [c,d]=await api('spin',{hall});assert.equal(c,400);assert.equal(d.error,'hall_address_unverified');[c,d]=await old({action:'begin',hall});assert.equal(c,400);assert.equal(d.error,'hall_address_unverified');
 const ticket=await signToken({kind:'lamp',owner:'guard',hall,at:Date.now()-15000,exp:Math.floor(Date.now()/1000)+60},env);[c,d]=await old({action:'finish',hall,ticket});assert.equal(c,400);assert.equal(d.error,'hall_address_unverified');[c,d]=await old({action:'spin',hall,ticket});assert.equal(c,400);assert.equal(d.error,'hall_address_unverified');
}
let [,me]=await api('me');for(const hall of [...history,alias])assert.equal(me.halls[hall].first,'2021-01-01');
let [,visitor]=await old();for(const hall of [...history,alias])assert.equal(visitor.visits[hall],'2021-01-01');
assert.equal((await api('log',{hall:real,kind:'visit',at:{x:hallSpot(real)[0],y:hallSpot(real)[1],r:20}}))[0],200);
assert.equal(sql.prepare('SELECT COUNT(*) n FROM lamp_log').get().n,history.length+2);
});
