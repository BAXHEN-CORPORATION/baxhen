import { normalize } from '../public/offer/model.mjs'

export function evaluate(rows){
  const valid=rows.filter(r=>Number.isInteger(r.score)&&r.score>=0&&r.score<=10)
  const n=valid.length
  const promoters=valid.filter(r=>r.score>=9).length
  const detractors=valid.filter(r=>r.score<=6).length
  return {n,withoutScore:rows.filter(r=>r.npsAt&&r.score===null).length,promoters,
    passive:n-promoters-detractors,detractors,nps:n?Math.round(100*(promoters-detractors)/n):null}
}

export function followUp(r){
  if(!r.delivered)return ''
  if(!r.npsAt)return r.surveyAt?'Aguardar nota sem insistir':'Pedir nota de 0 a 10'
  if(!Number.isInteger(r.score))return 'Avaliação dispensada'
  if(r.score<9)return r.improve?'Rever melhoria':'Perguntar o que faltou para 9 ou 10'
  if(!r.highlight)return 'Perguntar o que fez mais diferença'
  if(r.decline)return 'Convite recusado'
  if(r.feedback||r.referral)return [r.feedback?'Depoimento recebido':'',r.referral?'Indicação registada':''].filter(Boolean).join(' · ')
  return r.invite?'Convite enviado · sem insistir':'Convidar a dar depoimento ou indicar'
}

export function basicPackage(country){
  const market=normalize(country??'')
  const pt=['portugal','pt','prt'].includes(market)
  const us=['us','usa','unitedstates','unitedstatesofamerica','estadosunidos','estadosunidosdaamerica','eua'].includes(market)
  if(!pt&&!us)return null
  return {videosPerWeek:1,pricePerMonth:97,currency:pt?'EUR':'USD'}
}

// Private guidance only. The optional testimonial has no bearing on the offer.
export function commercialFit(r){
  if(!r.delivered||!r.highlight||![9,10].includes(r.score)||!(r.consult??r.d.consult))return null
  // A second service needs a later conversation that confirms a different need.
  const prior=[r.websiteAt,r.packageAt].filter(Boolean).map(Date.parse)
  if(prior.length&&(!r.diagnosis||Date.parse(r.diagnosis.at)<=Math.max(...prior)))return null
  const {pain,interest}=r.diagnosis??r.d
  const wantsSite=interest==='new'||interest==='redesign'
  const clarify=reason=>({reason,event:null,kind:'clarify'})
  if(pain==='social'){
    if(r.packageAt)return null
    const plan=basicPackage(r.d.country||r.market)
    if(!plan)return clarify('Confirmar o mercado e a moeda com Leonardo antes de indicar um preço')
    const usd=plan.currency==='USD',fee=plan.pricePerMonth
    const price=usd?'US$ '+fee:fee+' €'
    return {event:'package',kind:'basic',plan,
      reason:'1 vídeo por semana · '+price+'/mês',
      message:r.d.lang==='en'
        ?'If you’d like to keep going, I can make one video a week for '+(usd?'US$':'€')+fee+' a month. Want to hear my idea for next week?'
        :'Se quiser continuar, posso criar um vídeo por semana para o seu negócio. A mensalidade é de '+price+'. Quer que lhe conte a minha ideia para a próxima semana?'}
  }
  if(pain==='service')return clarify('Atendimento · identificar onde as mensagens ficam sem resposta')
  if(pain==='repeat')return clarify('Fidelização · perguntar como volta a falar com os clientes')
  if(pain==='sales')return clarify('Vendas · rever onde se perdeu o último orçamento')
  if(wantsSite&&['site','discovery'].includes(pain)){
    if(r.websiteAt)return null
    const purpose=pain==='site'?'receber pedidos online':'chegar a novos clientes'
    return {event:'website',kind:interest,
      reason:(interest==='new'?'Criar site':'Reformular site')+' para '+purpose+' · confirmar objetivo e âmbito'}
  }
  if(pain==='site')return clarify('Pedidos no site · verificar o obstáculo e se pretende uma alteração')
  if(pain==='discovery')return clarify('Aquisição · identificar como chegou o último cliente antes de propor um canal')
  return clarify('Clarificar a dificuldade com um exemplo recente antes de propor um serviço')
}
