import {hallSpot} from '../functions/api/_lib/halls.js'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {signToken} from '../functions/api/_lib/auth.js'
import {onRequest} from '../functions/api/lampstand/visits.js'
import {HALL_IDS,hallActionAllowed} from '../functions/api/_lib/halls.js';const halls=[...HALL_IDS].filter(hallActionAllowed)
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('migrations/0001_auth_usage.sql','utf8'))
db.exec("INSERT INTO users (id,provider,provider_sub,created_at,last_login_at,last_active_at) VALUES ('a','google','xy',1,1,1),('b','line','yx',1,1,1)")
const env={SESSION_SECRET:crypto.randomUUID(),DB:{async batch(qs){return qs.map(q=>q.run())},prepare(sql){
 const q=()=>db.prepare(sql.replaceAll('?1','?'));let p=[]
 return {bind(...args){p=sql.includes('?1')?sql.match(/[?]1/g).map(()=>args[0]):args;return this},run(){return q().run(...p)},all(){return {results:q().all(...p)}},first(f){const v=q().get(...p);return f?v?.[f]:v}}}}}
let now=Date.parse('2026-12-31T14:10:00Z');Date.now=()=>now
let owner='a'
async function call(action,ticket,hall=halls[0],expected=200){
 const cookie=await signToken({uid:owner,sv:1,exp:now/1000+900},env)
 const request=new Request('https://example.com/api/lampstand/visits',{method:action?'POST':'GET',headers:{Cookie:'btm_session='+cookie,Origin:'https://example.com','Content-Type':'application/json'},body:action?JSON.stringify({action,ticket,hall,account:owner,at:{x:hallSpot(hall)[0],y:hallSpot(hall)[1],r:20}}):undefined})
 const result=await onRequest({request,env});assert.equal(result.status,expected);return result.json()
}
const start=await call('begin')
await call('finish',start.ticket,halls[0],422)
now+=10500
const finish=await call('finish',start.ticket)
assert.equal(finish.spins.length,0)
await call('spin',finish.permit,halls[1],422)
const one=await call('spin',finish.permit)
const two=await call('spin',finish.permit)
assert.deepEqual(one.drop,two.drop);assert.equal(two.spins.length,1)
now+=130000;await call('spin',finish.permit,halls[0],422)
db.exec("UPDATE users SET merged_into='b' WHERE id='a'");owner='b'
assert.equal((await call()).spins.length,1)
for(let n of [1,2]){
 const t=await call('begin');now+=11000
 const grant=await call('finish',t.ticket)
 const loot=await call('spin',grant.permit);assert.equal(loot.spins.length,n)
 assert.equal(loot.visits[halls[0]],'2026-12-31');now+=7200000
}
console.log('Grant, duplicate, expiry, merge, first visit, Taiwan midnight PASS')
