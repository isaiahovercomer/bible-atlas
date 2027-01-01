import {resolveActiveUser,signToken,verifyToken,jsonResponse as reply} from '../_lib/auth.js';
import {hallId,HALL_IDS,hallActionAllowed} from '../_lib/halls.js';
import {ensure,mark,personLog} from '../_lib/lamp.js';
import {checkSpot} from '../_lib/lamp-spot.js';
// 和 /lamp/ 共用同一份打卡記錄（lamp_log）。留着這個介面，是給還開着舊版 /lampstand/ 地圖的人用。
const family='WITH RECURSIVE family(id) AS (SELECT ? UNION SELECT u.id FROM users u JOIN family f ON u.merged_into=f.id)'
// 新的一次掉好幾件，舊頁面只認得五種、一次一件
const old=r=>r&&({...r,item:r.item.split(',').find(k=>['oil','bread','boots','shield','sword'].includes(k))||'oil'})
const localDay=ms=>new Date(ms+28800000).toISOString().slice(0,10)
export async function onRequest({request:r,env}){
 const {method}=r;
 if(!['GET','POST'].includes(method))return reply({error:'method'},405);
 if(method==='POST'&&(r.headers.get('Origin')!==new URL(r.url).origin||r.headers.get('Content-Type')!=='application/json'))return reply({error:'origin'},403);
 const auth=await resolveActiveUser(r,env);
 if(auth.status!=='active')return reply({error:'login'},401);
 const owner=auth.user.id,db=env.DB;
 await ensure(db);
 await db.prepare('CREATE TABLE IF NOT EXISTS lamp_spins (owner TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, hall TEXT NOT NULL, day TEXT NOT NULL, item TEXT NOT NULL, PRIMARY KEY(owner,hall,day))').run();
 let permit=null,drop=null;
 if(method==='POST'){
  const body=await r.text();if(body.length>2048)return reply({error:'size'},413);
  let input;try{input=JSON.parse(body)}catch{return reply({error:'json'},400)}
  if(input?.account!==owner)return reply({error:'account_changed'},409);
  const {ticket}=input,hall=hallId(String(input.hall)),now=Date.now();
  if(!hall)return reply({error:'hall'},400);
  if(!hallActionAllowed(hall))return reply({error:'hall_address_unverified'},400);
  if(input.action==='begin')return reply({ticket:await signToken({kind:'lamp',owner,hall,at:now,exp:Math.floor(now/1000)+70},env)});
  const proof=await verifyToken(ticket,env);
  const day=localDay(now)
  if(input.action==='spin'){
   if(proof?.kind!=='lamp-spin'||proof.owner!==owner||proof.hall!==hall||proof.day!==day||!Number.isFinite(proof.exp))return reply({error:'checkin_required'},422)
   const n=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296
   const item=n<.45?'oil':n<.75?'bread':n<.90?'boots':n<.97?'shield':'sword'
   // Enforce one daily grant, including records from linked identities.
   await db.prepare(family+` INSERT OR IGNORE INTO lamp_spins(owner,hall,day,item)
     SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM lamp_log WHERE user_id IN (SELECT id FROM family) AND kind='visit' AND hall=? AND day=?)
     AND NOT EXISTS(SELECT 1 FROM lamp_spins WHERE owner IN (SELECT id FROM family) AND hall=? AND day=?)`)
     .bind(owner,owner,hall,day,item,hall,day,hall,day).run()
   drop=await db.prepare(family+' SELECT hall,day,item FROM lamp_spins WHERE owner IN (SELECT id FROM family) AND hall=? AND day=? ORDER BY rowid LIMIT 1').bind(owner,hall,day).first()
   if(!drop)return reply({error:'missing_visit'},409)
  }else{
  if(input.action!=='finish'||proof?.kind!=='lamp'||proof.owner!==owner||proof.hall!==hall||!(now-proof.at>=10000&&now-proof.at<=70000))return reply({error:'dwell'},422);
  const spot=await checkSpot(db,owner,hall,input.at,now);if(spot.error)return reply({error:spot.error},422)
  await mark(db,owner,hall,'visit',spot.at)
  permit=await signToken({kind:'lamp-spin',owner,hall,day,exp:Math.floor(now/1000)+120},env)
  }
 }
 const visits={},log=await personLog(db,owner);for(const [hall,h] of Object.entries(log.halls))if(h.first)visits[hall]=h.first;
 const history=await db.prepare(family+' SELECT hall,day,item FROM lamp_spins WHERE owner IN (SELECT id FROM family) ORDER BY day,rowid').bind(owner).all()
 const unique=new Map()
 for(const row of history.results){
  const k=row.hall+'|'+row.day
  if(HALL_IDS.has(row.hall)&&!unique.has(k))unique.set(k,old(row))
 }
 return reply({account:owner,visits,spins:[...unique.values()],permit,drop:old(drop),today:localDay(Date.now())})
}
