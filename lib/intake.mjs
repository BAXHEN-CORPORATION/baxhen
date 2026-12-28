import { clean, choices, follow, message } from '../public/offer/model.mjs'
import { register, read, condition, list, active, limit } from './campaign.mjs'
export { register }
export function emailData(row) {
  const {d,id,status,slot,when,notice}=row
  return {
    'form-name':'baxhen-video-100',
    subject:'Baxhen | '+(status==='wait'?'Lista de espera':'Vaga '+slot+' de 100')+' | '+id,
    referencia:id, estado:status==='wait'?'Lista de espera':'Vaga '+slot+' de 100',
    negocio:d.business, nome:d.name, ...(d.phone?{whatsapp:d.phone}:{}), email:d.email, cidade:d.city, pais:d.country,
    instagram:d.social, outra_rede:d.other, site:d.url||(d.site==='no'?'Sem site':''),
    interesse_site:choices.interest[d.interest]?.[0]??'',
    video:choices.video[d.video]?.[0]??'A definir no WhatsApp', destaque:d.focus,
    dificuldade:choices.pain[d.pain]?.[0]??'',
    pergunta:follow[d.pain]?.[0]??'O que gostaria de destacar no vídeo?', exemplo:d.example, contacto_pedido:'Sim',
    conversa_comercial:d.consult?'Pediu sugestões':'Apenas sobre o vídeo',
    condicoes:'24 h desde o primeiro pedido no WhatsApp para materiais e validação. Entregar o vídeo e só depois pedir a avaliação opcional.',carteira:row.lane||'Espera',idioma:d.lang,origem:d.source,data_utc:when,aviso:notice
  }
}
// Record forwarding separately. A failure never removes or reallocates a slot.
export async function notify(store,row,send){
  const name='mail/'+row.id
  const old=await read(store,name)
  if(old?.data.state==='accepted')return 'accepted'
  if(old?.data.state==='sending'&&Date.now()-old.data.at<120000)return 'sending'
  const result=await store.setJSON(name,{state:'sending',at:Date.now()},condition(old))
  if(!result.modified)return 'sending'
  let state='retry'
  try{if(await send(emailData(row)))state='accepted'}catch{}
  await store.setJSON(name,{state,at:Date.now()},{onlyIfMatch:result.etag})
  return state
}
function reply(status,data) {
  return Response.json(data,{status,headers:{'cache-control':'private, no-store','x-content-type-options':'nosniff'}})
}
export async function handle(request,{store,send,phone,preview=false,waitUntil}){
  if(!/^[1-9]\d{7,14}$/.test(phone||''))return reply(503,{error:'offline'})
  try{
    if(request.method==='GET'){
      const rows=await list(store)
      return reply(200,{full:rows.filter(active).length>=limit,preview})
    }
    if(request.method!=='POST')return reply(405,{error:'method'})
    if(!request.headers.get('content-type')?.startsWith('application/json'))return reply(415,{error:'type'})
    if(Number(request.headers.get('content-length'))>12000)return reply(413,{error:'size'})
    const body=await request.text()
    if(body.length>12000)return reply(413,{error:'size'})
    let raw
    try{raw=JSON.parse(body)}catch{return reply(400,{error:'form'})}
    const result=await register(store,raw)
    if(result.conflict)return reply(409,{error:'duplicate',phone})
    const {row,fresh}=result
    const receipt={id:row.id,status:row.status,slot:row.slot,fresh,started:!!row.asked}
    const d=clean(raw)
    const text=message(d,receipt)
    const pending=notify(store,row,send).catch(()=> 'retry')
    let mail
    // The slot is already stored. Only defer mail if the runtime keeps it alive.
    if(!preview&&d.flow&&typeof waitUntil==='function'){
      try{waitUntil(pending);mail='sending'}catch{mail=await pending}
    }else mail=await pending
    return reply(200,{...receipt,preview,phone,mail,text,...(preview?{exampleMail:emailData(row)}:{})})
  }catch(error){return error.field?reply(422,{error:error.field}):reply(503,{error:'offline'})}
}
