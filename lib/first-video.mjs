import {randomUUID} from 'node:crypto'
import {clean} from '../public/offer/model.mjs'

export const storeName='baxhen-first-video-2027-v1'
export const campaign='first-2027'
const product={campaign,amountCents:1700,currency:'EUR',payment:'arrange_on_whatsapp'}
const services={
  promo:['vídeo promocional','promotional video'],
  clip:['corte de vídeo','edited clip']
}
const read=(store,key)=>store.getWithMetadata(key,{type:'json',consistency:'strong'})
const reply=(status,data)=>Response.json(data,{status,headers:{'cache-control':'private, no-store','x-content-type-options':'nosniff'}})
export function emailData({id,d,service,when,amountCents}){
  const price=amountCents/100+' EUR'
  // Keep the existing private Forms notification route. No new mailing list.
  return {'form-name':'baxhen-video-100',subject:'Baxhen | '+price+' | '+services[service][0]+' | '+id,
    referencia:id,estado:'Novo pedido · pagamento por combinar',negocio:d.business,cidade:d.city,
    instagram:d.social,site:d.url,video:services[service][0],contacto_pedido:'Sim',
    conversa_comercial:'Apenas sobre o primeiro vídeo',idioma:d.lang,origem:d.source,data_utc:when,
    aviso:campaign,carteira:'Ano Novo 2027',condicoes:'Primeiro vídeo por '+price+'. Confirmar elegibilidade e combinar pagamento pelo WhatsApp. Sem cobrança no site.'}
}
function message({id,d,service,amountCents}){
  const price=amountCents/100
  const en=d.lang==='en',kind=services[service][Number(en)]
  const intro=en?'Hi Leo! I’d like my first '+kind+' for €'+price+'.':'Olá, Leo! Quero o meu primeiro '+kind+' por '+price+' €.'
  return [intro,d.business+' · '+d.city,d.social||d.url,
    en?'Can we discuss the details and payment here?':'Podemos combinar os detalhes e o pagamento por aqui?',
    'Baxhen #'+id].join('\n')
}
async function notify(store,row,send){
  const key='mail/'+row.id,old=await read(store,key)
  if(old?.data.state==='accepted')return 'accepted'
  if(old?.data.state==='sending'&&Date.now()-old.data.at<120000)return 'sending'
  const result=await store.setJSON(key,{state:'sending',at:Date.now()},old?{onlyIfMatch:old.etag}:{onlyIfNew:true})
  if(!result.modified)return 'sending'
  let state='retry'
  try{if(await send(emailData(row)))state='accepted'}catch{}
  await store.setJSON(key,{state,at:Date.now()},{onlyIfMatch:result.etag})
  return state
}
export async function intake(req,{store,send,phone,waitUntil}){
  if(!/^[1-9]\d{7,14}$/.test(phone||''))return reply(503,{error:'offline'})
  if(req.method==='GET')return reply(200,{...product,open:true})
  if(req.method!=='POST')return reply(405,{error:'method'})
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json')return reply(415,{error:'type'})
  if(Number(req.headers.get('content-length'))>6000)return reply(413,{error:'size'})
  try{
    const body=await req.text()
    if(body.length>6000)return reply(413,{error:'size'})
    let raw
    try{raw=JSON.parse(body)}catch{return reply(400,{error:'form'})}
    if(raw?.campaign!==campaign||typeof raw.service!=='string'||!Object.hasOwn(services,raw.service)||
       typeof raw.attempt!=='string'||!/^[a-f0-9]{32}$/.test(raw.attempt))return reply(422,{error:'form'})
    const d=clean({...raw,flow:'profile'})
    const key='requests/'+raw.attempt
    const row={...product,service:raw.service,id:'NY27-'+randomUUID().slice(0,13).toUpperCase(),
      when:new Date().toISOString(),status:'requested',d:{business:d.business,city:d.city,social:d.social,
      url:d.url,lang:d.lang,contact:true,source:d.source}}
    // A cached page must never create a request at a price the visitor did not see.
    const current=raw.quotedCents===product.amountCents
    const saved=current && await store.setJSON(key,row,{onlyIfNew:true})
    if(!saved?.modified){
      const old=(await read(store,key))?.data
      if(!old&&!current)return reply(409,{error:'price'})
      if(!old||old.service!==row.service||Object.keys(row.d).some(k=>old.d[k]!==row.d[k]))return reply(409,{error:'conflict'})
      Object.assign(row,old)
    }
    const pending=notify(store,row,send).catch(()=> 'retry')
    if(waitUntil){try{waitUntil(pending)}catch{await pending}}else await pending
    return reply(200,{id:row.id,phone,text:message(row),...product,amountCents:row.amountCents})
  }catch(e){return e.field?reply(422,{error:e.field}):reply(503,{error:'offline'})}
}
