import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import retired from '../netlify/functions/video-offer.mjs'
import endpoint from '../netlify/functions/first-video.mjs'
import {intake,storeName} from '../lib/first-video.mjs'

const origin='https://www.baxhen.com'
const example={business:'Teste Local',city:'Setúbal',social:'@loja.pt',lang:'pt',source:'exemplo',
  service:'promo',campaign:'first-2027',quotedCents:1700,contact:true,attempt:'a'.repeat(32)}
const req=(data,host=origin)=>new Request(origin+'/.netlify/functions/first-video',{method:'POST',
  headers:{origin:host,'content-type':'application/json'},body:JSON.stringify(data)})
function harness(){
 const db=new Map(),mail=[]
 let revision=0
 const store={getWithMetadata:async k=>db.get(k),setJSON:async(k,val,c)=>{
    const old=db.get(k)
    if((c.onlyIfNew&&old)||(c.onlyIfMatch&&c.onlyIfMatch!==old?.etag))return {modified:false}
    const row={etag:String(++revision),data:val}
    db.set(k,row)
    return {modified:true,etag:row.etag}
 }}
 const call=(patch={},opts={})=>intake(req({...example,...patch}),{store,send:async f=>{mail.push(f);return true},phone:'351000000000',...opts})
 return {db,call,mail}
}
test('Closed campaign never registers new orders or transfers its visitors automatically',async()=>{
 for(const method of ['GET','POST'])assert.equal((await retired(new Request(origin,{method}))).status,410)
 assert.notEqual(storeName,'baxhen-video-100-v1')
 for(const [old,to] of [['video-oferta','primeiro-video'],['free-video','first-video']]){
  const body=await readFile('public/'+old+'.html','utf8')
  assert.doesNotMatch(body,/<form|<script/)
  assert.ok(body.includes('href="/'+to+'"'))
  const paid=await readFile('public/'+to+'.html','utf8')
  assert.doesNotMatch(paid,/ticket|grátis|gratuit|\bfree\b|24 horas|100 vagas/i)
  for(const page of [body,paid]){
    assert.match(page,/17 €|€17/)
    assert.doesNotMatch(page,/10 €|€10/)
  }
  assert.match(paid,/data-quoted-cents="1700"/)
 }
})
test('Website accepts only same-origin production requests',async()=>{
 assert.equal((await endpoint(req(example),{deploy:{context:'deploy-preview'}})).status,403)
 assert.equal((await endpoint(req(example,'https://example.org'),{deploy:{context:'production'}})).status,403)
})
test('Both languages, both services and both kinds of reference retain the euro price and scope',async()=>{
 for(const lang of ['en','pt'])for(const service of ['clip','promo'])for(const social of ['@loja.pt','example.org']){
  const {call,db,mail}=harness()
  const res=await call({lang,service,social,amountCents:0,currency:'USD',paid:true,phone:'000'})
  assert.equal(res.status,200)
  const data=await res.json(),order=db.get('requests/'+example.attempt).data
  assert.match(data.text,lang==='pt'?/17 €/:/€17/)
  assert.match(data.text,service==='clip'?/corte de vídeo|edited clip/:/promocional|promotional/)
  assert.match(data.text,/NY27-/)
  assert.equal(order.service,service)
  assert.equal(order.amountCents,1700)
  assert.equal(data.amountCents,1700)
  assert.match(mail[0].condicoes,/17 EUR/)
  assert.equal(order.currency,'EUR')
  assert.equal(order.status,'requested')
  assert.ok(!order.d.phone&&!order.paid)
  assert.ok(data.text.includes(social))
  assert.equal(mail[0].referencia,data.id)
  assert.match(mail[0].subject,/17 EUR/)
  assert.doesNotMatch(JSON.stringify(mail[0]),/24 h|grátis|100 vagas/i)
  assert.equal(mail[0]['form-name'],'baxhen-video-100')
 }
})
test('No accidental duplicate emails or overwrites across retries',async()=>{
 const {call,mail}=harness()
 const replies=await Promise.all([call(),call(),call()])
 const ids=await Promise.all(replies.map(async r=>(await r.json()).id))
 assert.equal(new Set(ids).size,1)
 assert.equal(mail.length,1)
 assert.equal((await call({service:'clip'})).status,409)
})
test('Invalid fields, unsupported services and old versions do not create an order',async()=>{
 const {call,db}=harness()
 for(const body of [{contact:false},{social:''},{social:'instagram.com/reel/123'},{city:''},{attempt:''},{trap:'bad'},{service:'site'},{campaign:'motion100'}])
  assert.equal((await call(body)).status,422)
 assert.equal(db.size,0)
})
test('Email failure does not lose the enquiry or imply payment',async()=>{
 const {call,db,mail}=harness()
 const msg=await (await call({},{send:async()=>false})).json()
 assert.equal(db.get('mail/'+msg.id).data.state,'retry')
 assert.equal((await (await call()).json()).id,msg.id)
 assert.equal(mail.length,1)
})

test('New offers cost 17 euros and cached old pages cannot silently order at a new price',async()=>{
 const {db,call,mail}=harness()
 const info=await intake(new Request(origin),{phone:'351000000000'})
 assert.equal((await info.json()).amountCents,1700)
 const home=await readFile('app/page.tsx','utf8')
 assert.match(home,/Primeiro vídeo por 17 €/)
 assert.match(home,/first video for €17/)
 for(const quotedCents of [undefined,1000,1]){
  const r=await call({quotedCents})
  assert.equal(r.status,409)
  assert.equal((await r.json()).error,'price')
 }
 assert.equal(db.size,0)
 assert.equal(mail.length,0)
})
test('Retried requests and retried notifications retain the originally agreed amount',async()=>{
 const {db,call,mail}=harness()
 const old=await (await call({},{send:async()=>false})).json()
 db.get('requests/'+example.attempt).data.amountCents=1000
 for(const quotedCents of [undefined,1700]){
  const replay=await (await call({quotedCents})).json()
  assert.equal(replay.id,old.id)
  assert.equal(replay.amountCents,1000)
  assert.match(replay.text,/10 €/)
 }
 assert.equal(mail.length,1)
 assert.match(mail[0].subject,/10 EUR/)
 assert.match(mail[0].condicoes,/10 EUR/)
})
