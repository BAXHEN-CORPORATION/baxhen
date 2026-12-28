import { randomUUID } from 'node:crypto'
import { commercialFit } from './nps.mjs'
import { clean, businessKeys, choices } from '../public/offer/model.mjs'

export const storeName='baxhen-video-100-v1'
export const limit=100
export const ledger='campaign-v1'
export const hour=3600000
export const responseWindow=24*hour
const iso=ms=>new Date(ms).toISOString()
const sleep=n=>new Promise(resolve=>setTimeout(resolve,n))
export const active=r=>r.status==='reserved'||r.status==='delivered'
export const due=(r,now)=>r.status==='reserved'&&r.deadline&&!r.approved&&Date.parse(r.deadline)<=now
export const read=(store,id)=>store.getWithMetadata(id,{type:'json',consistency:'strong'})
export const plain=(store,id)=>store.get(id,{type:'json',consistency:'strong'})
export const condition=row=>row?{onlyIfMatch:row.etag}:{onlyIfNew:true}
export const list=async store=>(await plain(store,ledger))??[]

function assign(r,slot,now){
  Object.assign(r,{status:'reserved',slot,lane:String(Math.ceil(slot/10)).padStart(2,'0'),reservedAt:iso(now)})
  r.history.push({event:'reserve',at:iso(now),slot})
}
function reconcile(rows,now){
  const used=new Set()
  let changed=false
  for(const r of rows){
    if(due(r,now)){
      r.status='expired'
      r.history.push({event:'expire',at:r.deadline})
      changed=true
    }
    if(!active(r))continue
    if(used.has(r.slot)||!Number.isInteger(r.slot)||r.slot<1||r.slot>limit)throw Error('Invalid slot')
    used.add(r.slot)
  }
  let i=1
  for(const r of rows){
    if(r.status!=='wait')continue
    while(used.has(i))i++
    if(i>limit)break
    assign(r,i++,now)
    changed=true
  }
  return changed
}

// A single conditional write serialises registration, deadlines, promotions and
// delivery across all locales. No external effects inside the retry loop.
async function update(store,change,clock=Date.now){
  for(let turn=0;turn<150;turn++){
    const current=await read(store,ledger),rows=current?.data??[]
    if(!Array.isArray(rows))throw Error('Storage')
    const now=clock()
    const changed=reconcile(rows,now)
    const result=change(rows,now)
    if(!changed&&!result.write)return result.value
    if((await store.setJSON(ledger,rows,condition(current))).modified)return result.value
    await sleep(Math.floor(Math.random()*Math.min(180,(turn+1)*12)))
  }
  throw Error('Try again')
}
export const sweep=(store,clock)=>update(store,rows=>({value:rows}),clock)

export async function register(store,raw,clock){
  const d=clean(raw),keys=businessKeys(d),id=randomUUID().slice(0,13).toUpperCase()
  // Profiles and websites are public. Replays require the original browser's
  // random request ID as well as both business keys, never two missing phones.
  const byProfile=d.flow==='profile'||d.flow==='instagram'
  const attempt=byProfile&&typeof raw.attempt==='string'&&/^[a-f0-9]{32}$/.test(raw.attempt)?raw.attempt:null
  return update(store,(rows,now)=>{
    const match=rows.find(x=>x.keys.some(k=>keys.includes(k)))
    if(match){
      const replay=byProfile
        ?attempt&&match.attempt===attempt&&keys.every(k=>match.keys.includes(k))
        :d.phone&&match.d.phone===d.phone
      if(!replay||['expired','delivered'].includes(match.status))
        return {value:{conflict:true}}
      return {value:{row:match,fresh:false}}
    }
    const notice={profile:'100-v6',instagram:'100-v5',quick:'100-v4'}[d.flow]??'100-v3'
    const row={id,keys,d,when:iso(now),notice,status:'wait',history:[]}
    if(attempt)row.attempt=attempt
    rows.push(row)
    reconcile(rows,now)
    return {write:true,value:{row,fresh:true}}
  },clock)
}

const required={brief:'asked',preview:'brief',approve:'preview',deliver:'approved',
  survey:'delivered',nps:'delivered',improve:'npsAt',highlight:'npsAt',
  invite:'highlight',feedback:'highlight',referral:'highlight',decline:'highlight',
  package:'highlight',website:'highlight'}
const marker={ask:'asked',brief:'brief',preview:'preview',approve:'approved',deliver:'delivered',
  survey:'surveyAt',nps:'npsAt',improve:'improve',highlight:'highlight',invite:'invite',
  feedback:'feedback',referral:'referral',decline:'decline',package:'packageAt',website:'websiteAt'}
const reviewEvents=['draft','reviewSent','leoApprove','leoChanges']
const versioned=[...reviewEvents,'preview','approve','deliver']

function matchDraft(r,{revision,digest}){
  if(!r.draft||revision!==r.draft.revision||digest!==r.draft.digest)
    throw Error('A versão ou o ficheiro não corresponde ao rascunho atual')
}

// Used both immediately before a manual transfer and when recording its receipt.
export function checkTransfer(r,{event,revision,digest},now=Date.now()){
  if(!['preview','deliver'].includes(event)||r.status!=='reserved'||due(r,now))throw Error('Envio indisponível')
  matchDraft(r,{revision,digest})
  if(!r.draft.approvedAt||r.draft.changesAt)throw Error('Falta a aprovação de Leonardo')
  if(event==='preview'&&r.preview)throw Error('Prévia já enviada')
  if(event==='deliver'&&(!r.preview||!r.approved))throw Error('Falta a validação do cliente')
}

function trackDraft(r,data,ms){
  const {event,revision,digest,reviewer}=data
  const d=r.draft
  if(r.status!=='reserved'||!r.brief||r.approved)throw Error('Revisão fora da etapa de produção')
  const last=d?.changesAt??r.preview??d?.approvedAt??d?.notifiedAt??d?.at??r.brief
  if(ms<Date.parse(last))throw Error('Revisão fora de ordem')
  if(event==='draft'){
    if(revision!==(d?.revision??0)+1||d?.digest===digest)throw Error('Registe um novo ficheiro com a próxima versão')
    delete r.preview
    r.draft={revision,digest,at:iso(ms)}
    return
  }
  matchDraft(r,data)
  if(d.changesAt)throw Error('Ajustes pedidos. Prepare outra versão')
  if(event==='reviewSent'){
    if(d.notifiedAt)throw Error('Aviso já registado')
    d.notifiedAt=iso(ms)
    return
  }
  if(!d.notifiedAt||reviewer!=='Leonardo')throw Error('Confirme o aviso e a decisão de Leonardo')
  if(event==='leoChanges'){
    d.changesAt=iso(ms)
    delete d.approvedAt
    delete r.preview
  }else{
    if(d.approvedAt)throw Error('Revisão já aprovada')
    d.approvedAt=iso(ms)
  }
}

export function reviewAlert(r,now=Date.now()){
  const d=r.draft
  if(!d||d.approvedAt||d.changesAt||r.status!=='reserved'||due(r,now))return null
  return {id:r.id,lane:r.lane,revision:d.revision,deadline:r.deadline,
    pendingNotice:!d.notifiedAt,step:step(r,now)}
}

export async function record(store,data,clock){
  const {id,event,proof,at,lane,score,format,pain,interest,revision,digest,reviewer}=data
  const isReview=reviewEvents.includes(event),tracked=versioned.includes(event)
  if(!Object.hasOwn(marker,event)&&!isReview&&!['diagnosis','note','interest','withdraw','permission','revoke'].includes(event))throw Error('Evento inválido')
  if(tracked&&(!Number.isSafeInteger(revision)||revision<1||typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest)))throw Error('Versão e SHA-256 obrigatórios')
  const decision=event==='leoApprove'||event==='leoChanges'
  if(decision&&reviewer!=='Leonardo')throw Error('A decisão cabe a Leonardo')
  if(typeof proof!=='string'||!proof.trim()||proof.length>450)throw Error('Indique a referência da mensagem ou nota privada')
  if(typeof at!=='string'||!/(Z|[+-]\d\d:\d\d)$/.test(at)||!Number.isFinite(Date.parse(at)))throw Error('Data com fuso obrigatório')
  const ms=Date.parse(at)
  return update(store,(rows,now)=>{
    const r=rows.find(x=>x.id===id)
    if(!r||!r.lane||r.lane!==lane)throw Error('Pedido fora da carteira')
    const receipt=r.history.find(h=>h.event===event&&h.proof===proof&&h.at===iso(ms))
    if(receipt){
      if(tracked&&(receipt.revision!==revision||receipt.digest!==digest))throw Error('Referência de outra versão')
      if(event==='brief'&&data.market!==undefined&&data.market!==r.market)throw Error('Mercado diferente do briefing')
      if((event==='nps'&&score!==r.score)||(event==='feedback'&&format!==r.format)||
         (event==='diagnosis'&&!r.history.some(h=>h.event===event&&h.proof===proof&&h.at===iso(ms)&&h.pain===pain&&h.interest===interest)))throw Error('Referência com outro valor')
      return {value:r}
    }
    if(tracked&&r.history.some(h=>h.revision&&h.proof===proof))throw Error('Use o comprovativo próprio desta etapa e versão')
    if(ms>now||ms<Date.parse(r.reservedAt))throw Error('Data fora do período do pedido')
    if(!active(r))throw Error('Pedido expirado')
    if(isReview)trackDraft(r,data,ms)
    if(event==='preview'||event==='deliver')checkTransfer(r,data,now)
    if(event==='approve')matchDraft(r,data)
    if(event==='preview'&&ms<Date.parse(r.draft.approvedAt))throw Error('Prévia anterior à aprovação de Leonardo')
    const flag=Object.hasOwn(marker,event)?marker[event]:null
    if(flag){
      if(r[flag])throw Error('Etapa já registada')
      const previous=required[event]
      if(previous&&(!r[previous]||Date.parse(r[previous])>ms))throw Error('Etapa anterior em falta')
      if(event==='brief'&&data.market!==undefined){
        if(!['quick','instagram','profile'].includes(r.d.flow)||!['PT','US'].includes(data.market))throw Error('Confirme o mercado do negócio')
        r.market=data.market
      }
      if(event==='ask'){
        if(ms+responseWindow<=now)throw Error('Confirmar o histórico antes de importar um prazo vencido')
        r.deadline=iso(ms+responseWindow)
      }
      if(event==='survey'&&r.npsAt)throw Error('Avaliação já encerrada')
      if(event==='nps'){
        if(r.surveyAt&&ms<Date.parse(r.surveyAt))throw Error('Nota anterior à pergunta')
        if(score!==null&&(!Number.isInteger(score)||score<0||score>10))throw Error('Nota inválida')
        r.score=score
      }
      if(event==='improve'&&(!Number.isInteger(r.score)||r.score>8))throw Error('Sem nota de 0 a 8')
      if(['highlight','invite','feedback','referral','decline','package','website'].includes(event)&&![9,10].includes(r.score))
        throw Error('Apenas para notas 9 ou 10')
      if(['invite','feedback','referral','decline'].includes(event)){
        if(r.decline||(r.invite&&ms<Date.parse(r.invite))||(['invite','decline'].includes(event)&&(r.feedback||r.referral)))
          throw Error('Convite encerrado ou fora de ordem')
        if(event==='feedback'){
          if(!['video','audio','text'].includes(format))throw Error('Formato do depoimento em falta')
          r.format=format
        }
      }
      if(event==='package'||event==='website'){
        const fit=commercialFit(r)
        if(fit?.event!==event||r.history.some(h=>['interest','withdraw','diagnosis'].includes(h.event)&&Date.parse(h.at)>ms))
          throw Error('Verifique interesse autorizado, necessidade, data e proposta anterior')
        if(event==='package')r.plan={...fit.plan}
        if(event==='website')r.websiteProject=fit.kind
      }
      r[flag]=iso(ms)
      if(event==='deliver')r.status='delivered'
    }
    if(event==='diagnosis'){
      if(!Object.hasOwn(choices.pain,pain)||!Object.hasOwn(choices.interest,interest)||
        (r.d.site==='no'&&['redesign','fine'].includes(interest))||(r.d.site==='yes'&&interest==='new'))
        throw Error('Confirme a dificuldade e o interesse no site')
      if(r.diagnosis&&ms<Date.parse(r.diagnosis.at))throw Error('Diagnóstico mais recente já registado')
      r.diagnosis={pain,interest,at:iso(ms)}
    }
    if(['permission','revoke','interest','withdraw'].includes(event)){
      const pair=['permission','revoke'].includes(event)?['permission','revoke']:['interest','withdraw']
      if(r.history.some(h=>pair.includes(h.event)&&Date.parse(h.at)>ms))throw Error('Já existe uma decisão posterior')
    }
    if(event==='permission'||event==='revoke'){
      if(!r.feedback||Date.parse(r.feedback)>ms)throw Error('Sem depoimento registado')
      r.publicPermission=event==='permission'
    }
    if(event==='interest'||event==='withdraw')r.consult=event==='interest'
    r.history.push({event,at:iso(ms),proof,...(tracked?{revision,digest}:{}),...(decision?{reviewer}:{}),...(event==='diagnosis'?{pain,interest}:{})})
    return {write:true,value:r}
  },clock)
}
export function step(r,now=Date.now()){
  if(due(r,now))return 'Prazo vencido · atualizar fila'
  if(r.status==='wait')return 'Lista de espera'
  if(r.status==='expired')return 'Prazo expirado'
  if(r.status==='delivered')return 'Entregue'
  if(!r.asked)return 'Enviar primeiro pedido'
  if(!r.brief)return 'Aguardar informações'
  if(!r.draft)return 'Preparar rascunho'
  const version=' · v'+r.draft.revision
  if(r.draft.changesAt)return 'Rever ajustes de Leonardo'+version
  if(!r.draft.notifiedAt)return 'Avisar Leonardo'+version
  if(!r.draft.approvedAt)return 'Aguardar Leonardo'+version
  if(!r.preview)return 'Enviar prévia ao cliente'+version
  if(!r.approved)return 'Aguardar validação do cliente'+version
  return 'Entregar pelo WhatsApp'
}
