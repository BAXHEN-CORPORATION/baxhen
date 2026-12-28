import {clean,localPrefix,message} from './model.mjs?v=4'

const el=id=>document.getElementById(id)
const en=document.documentElement.lang==='en'
const t=(pt,eng)=>en?eng:pt
const lang=t('pt','en'),form=el('form')
const query=new URLSearchParams(location.search)
const api='/.netlify/functions/video-offer'
const text=(id,pt,eng)=>{el(id).textContent=t(pt,eng)}
const input=key=>form.elements.namedItem(key)
const source=query.get('utm_content')||'direct'
for(const a of document.querySelectorAll('nav a')){
  if(a.lang===lang)a.setAttribute('aria-current','page')
  const url=new URL(a.href)
  for(const [key,value] of query){
    if(/^utm_(source|medium|campaign|content|term)$/.test(key)&&/^[\w.-]{1,60}$/.test(value))url.searchParams.set(key,value)
  }
  a.href=url.href
}
text('label','100 vídeos · 1 por negócio','100 videos · 1 per business')
el('headline').innerHTML=t('Um vídeo <em>grátis</em> para o seu negócio.','A <em>free video</em> for your business.')
text('promise','Sou o Leo, da Baxhen. Crio o seu Reel e entrego pelo WhatsApp.','I’m Leo from Baxhen. I’ll create your Reel and deliver it on WhatsApp.')
text('ticker','VÍDEOS','VIDEOS')
text('work','Ver vídeos da Baxhen ↗','See videos by Baxhen ↗')
el('work').href='https://www.baxhen.com/portfolio?lang='+lang
text('business-label','Nome do negócio','Business name')
text('city-label','Cidade','City')
text('phone-label','O seu WhatsApp','Your WhatsApp number')
input('business').placeholder=t('Ex. Café da Praça','e.g. Main Street Coffee')
input('city').placeholder=t(source==='lisboa'?'Lisboa':'Setúbal',source==='california'?'San Diego':'Miami')
input('phone').placeholder=t('912 345 678','(415) 555-0123')
function updatePhone(){
  const prefix=localPrefix(input('phone').value,lang)
  el('prefix').textContent=prefix
  el('prefix').hidden=!prefix
  text('dial-hint',prefix?'Outro país? Inclua o indicativo com +.':'Número com indicativo internacional.',
    prefix?'Outside the US? Include + and your country code.':'Number with country code.')
}
updatePhone()
text('consent','Represento este negócio e aceito o contacto por WhatsApp. Tenho 24 h a partir do primeiro pedido da Baxhen para enviar os materiais e validar o vídeo.','I represent this business and agree to WhatsApp contact. I have 24 hours from Baxhen’s first request to send materials and approve the video.')
text('next','O pedido fica guardado. No WhatsApp, toque em Enviar.','We’ll save your request. Just tap Send in WhatsApp.')
text('details-label','Condições e privacidade','Terms and privacy')
text('terms','Os primeiros 100 negócios com pedido válido recebem um vídeo cada, por ordem de inscrição, entre todos os países e idiomas. A inscrição e a lista de espera não iniciam o prazo. As 24 horas são seguidas e começam com o primeiro pedido de informações da Baxhen no WhatsApp. Se não enviar o material e validar a prévia a tempo, a vaga passa ao próximo negócio. Não é preciso comprar nada. Após a entrega, a avaliação, o depoimento e a indicação são opcionais. A divulgação exige autorização separada.',
  'The first 100 businesses with valid requests across all countries and languages get one video each, in registration order. Signing up or joining the waiting list doesn’t start the clock. You have 24 consecutive hours after Baxhen first asks for information on WhatsApp to send materials and approve the preview. If you miss the deadline, the spot passes to the next business. No purchase is required. Feedback, testimonials and referrals after delivery are optional. Sharing a testimonial requires separate permission.')
text('privacy','A Baxhen guarda o pedido na Netlify para gerir o vídeo e a fila de espera. A equipa pode receber os dados por email no Gmail. Mantemos os dados enquanto forem necessários para tratar o pedido e, se o autorizar, acompanhar o interesse nos nossos serviços. Propostas comerciais exigem a sua autorização separada. Ao continuar, o WhatsApp recebe o nome do negócio, a cidade e a referência do pedido para preparar a mensagem.',
  'Baxhen stores your request with Netlify to manage the video and waiting list. Our team may receive the details via Gmail. We keep your details for as long as needed to handle your request and, if you opt in, follow up on your interest in our services. Service proposals require separate permission. When you continue, WhatsApp receives your business name, city and request ID to prepare the message.')
text('rights','Para consultar, corrigir, retirar a autorização ou apagar os seus dados, escreva para','For access, corrections, withdrawal or deletion, email')

let ready=false,busy=false,full=false,demo=false,review=false
function button(){
  el('submit').disabled=!ready||busy
  el('button-label').textContent=busy?t('A guardar…','Saving…'):
    demo?t('Simular pedido','Simulate request'):
    full?t('Lista de espera pelo WhatsApp','Join waitlist on WhatsApp'):
    t('Continuar no WhatsApp','Continue to WhatsApp')
}
function error(msg){
  el('error').textContent=msg
  el('error').hidden=false
}
const tips={
  business:t('Indique o nome do negócio.','Enter your business name.'),
  city:t('Indique a cidade do negócio.','Enter your business city.'),
  phone:t('Confirme o número. Fora de Portugal, inclua + e o indicativo.','Check your number. Outside the US, include + and your country code.'),
  contact:t('Confirme que representa o negócio e aceita estas condições.','Confirm that you represent this business and agree to the terms.')
}
function fail(field){
  if(!Object.hasOwn(tips,field))return error(t('Verifique os dados e tente de novo.','Check your details and try again.'))
  error(tips[field])
  input(field).setAttribute('aria-invalid','true')
  input(field).setAttribute('aria-errormessage','error')
  input(field).focus()
}
form.addEventListener('input',e=>{
  if(e.target===input('phone'))updatePhone()
  if(e.target.hasAttribute('aria-invalid')){
    e.target.removeAttribute('aria-invalid')
    el('error').hidden=true
  }
})
window.addEventListener('pageshow',updatePhone)
function whatsapp(phone,body){
  if(!/^[1-9]\d{7,14}$/.test(phone)||!body)throw Error('Missing destination')
  return 'https://wa.me/'+phone+'?text='+encodeURIComponent(body)
}
function result(r){
  const wait=r.status==='wait',box=el('result')
  const url=r.preview?null:whatsapp(r.phone,r.text)
  form.hidden=true
  el('waiting').hidden=true
  box.hidden=false
  const add=(tag,txt,cls='')=>{
    const a=document.createElement(tag)
    a.textContent=txt
    a.className=cls
    box.append(a)
    return a
  }
  add('span',(r.preview?t('SIMULAÇÃO','SIMULATION'):'BAXHEN')+' · '+r.id,'ref')
  add('h2',review?t('Exemplo de mensagem','Sample message'):wait?t('Está na lista de espera.','You’re on the waiting list.'):t('Vaga reservada.','Your spot is reserved.'))
  if(r.preview){
    add('p',t('Simulação sem reservas reais, emails ou mensagens.','Simulation only. No live spots, emails or messages.'))
  }else{
    add('p',t('Toque em Enviar no WhatsApp. Se não abriu, use o botão abaixo.','Tap Send in WhatsApp. If it didn’t open, use the button below.'))
    const wa=add('a',t('Abrir WhatsApp','Open WhatsApp'),'action')
    wa.href=url
    wa.rel='noopener noreferrer'
  }
  if(!r.fresh&&!review)add('p',t('Este pedido já estava registado. Mantive a posição original.','This request was already registered. Your original place is unchanged.'))
  if(!review)add('p',wait?t('Faço cada vídeo pessoalmente. Se surgir uma vaga, contacto os negócios por ordem de inscrição. Ainda não há garantia de vídeo e o prazo não começou.','I make every video myself. If a spot opens up, I’ll contact businesses in order. A free video isn’t guaranteed and your clock hasn’t started.'):
    r.started?t('O seu prazo mantém-se. Consulte a primeira mensagem da Baxhen.','Your deadline is unchanged. Check Baxhen’s first request.'):
    t('As 24 horas começam com o primeiro pedido de informações da Baxhen pelo WhatsApp.','Your 24 hours start with Baxhen’s first request for information on WhatsApp.'))
  add('pre',r.text)
  if(r.exampleMail){
    const details=add('details','')
    const summary=document.createElement('summary')
    summary.textContent=t('Ver email interno simulado','View simulated internal email')
    const pre=document.createElement('pre')
    pre.textContent=Object.entries(r.exampleMail).slice(1).map(([k,v])=>k+' — '+v).join('\n')
    details.append(summary,pre)
  }
  if(r.preview)add('a',t('Voltar ao formulário','Back to the form'),'action').href=location.href
  box.focus({preventScroll:true})
  box.scrollIntoView({block:'start'})
  // Stay in the same tab to avoid blocked popups in Instagram's in-app browser.
  // Leave the manual link above usable even if switching apps is refused.
  if(url){try{window.location.assign(url)}catch{/* Manual link remains available. */}}
}
form.onsubmit=async e=>{
  e.preventDefault()
  if(!ready||busy)return
  el('error').hidden=true
  const data=Object.fromEntries(new FormData(form))
  Object.assign(data,{lang,flow:'quick',contact:input('contact').checked,source})
  let valid
  try{valid=clean(data)}catch(e){return fail(e.field)}
  if(review){
    const sample={preview:true,id:'DEMO',status:'reserved'}
    return result({...sample,text:message(valid,sample)})
  }
  busy=true
  button()
  try{
    const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(18000)})
    if(res.status===409){
      error(t('Já há um pedido para este negócio. ','This business already has a request. '))
      const link=document.createElement('a')
      link.href=whatsapp((await res.json()).phone,t('Olá, Leo! Pode ajudar-me a verificar o meu pedido do vídeo de oferta?','Hi Leo! Could you check my free video request?'))
      link.textContent=t('Verificar no WhatsApp','Check on WhatsApp')
      el('error').append(link)
      return
    }
    if(res.status===422)return fail((await res.json()).error)
    if(!res.ok)throw Error()
    const receipt=await res.json()
    if(!['reserved','wait'].includes(receipt.status)||!receipt.id||(!receipt.preview&&demo))throw Error()
    result(receipt)
  }catch{error(t('Não conseguimos confirmar o pedido. Tente de novo com os mesmos dados.','We couldn’t confirm your request. Please try again with the same details.'))}
  finally{busy=false;if(!form.hidden)button()}
}
button()
try{
  const res=await fetch(api,{cache:'no-store',signal:AbortSignal.timeout(8000)})
  if(!res.ok)throw Error()
  const state=await res.json()
  full=state.full
  review=state.review===true
  demo=state.preview||review
  if(demo){
    el('preview').hidden=false
    text('preview','TESTE','TEST')
    text('next','Simulação com dados fictícios. Não envia mensagens.','Use sample data. This simulation sends no messages.')
  }
  if(full||review){
    el('waiting').hidden=false
    if(full)text('waiting','As 100 vagas estão preenchidas. Pode entrar na lista de espera, sem garantia de oferta.','All 100 spots are taken. You can join the waiting list. A free video isn’t guaranteed.')
    else text('waiting','Prévia do formulário. As inscrições ainda não abriram.','Form preview. Applications are not open yet.')
  }
  ready=true
  button()
}catch{
  error(t('Não foi possível verificar as vagas. ','We couldn’t check availability. '))
  const reload=document.createElement('a')
  reload.href=location.href
  reload.textContent=t('Tentar novamente','Try again')
  el('error').append(reload)
}
