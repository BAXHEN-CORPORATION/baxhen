import {clean,message} from './model.mjs?v=6'

const el=id=>document.getElementById(id)
const en=document.documentElement.lang==='en'
const t=(pt,eng)=>en?eng:pt
const lang=t('pt','en'),form=el('form')
const query=new URLSearchParams(location.search)
const api='/.netlify/functions/video-offer'
const text=(id,pt,eng)=>{el(id).textContent=t(pt,eng)}
const input=key=>form.elements.namedItem(key)
const source=query.get('utm_content')||'direct'
text('label','100 vídeos · 1 por negócio','100 videos · 1 per business')
el('headline').innerHTML=t('Um vídeo <em>grátis</em> para o seu negócio.','A <em>free video</em> for your business.')
text('promise','Sou o Leo, da Baxhen. Crio o seu Reel e entrego pelo WhatsApp.','I’m Leo from Baxhen. I’ll create your Reel and deliver it on WhatsApp.')
text('ticker','VÍDEOS','VIDEOS')
const film=el('film')
const clip=t('/exemplos/olare-setubal','/offer/potjudice')
const local=location.hostname==='127.0.0.1'||location.hostname==='localhost'
const base=local&&!document.documentElement.hasAttribute('data-local-media')?'https://www.baxhen.com':''
const asset=base+clip
text('claim-label','Quero resgatar o meu ticket','Claim my ticket')
text('claim-note','A seguir, um exemplo com som · 34 s','Up next, a sample with sound · 40 sec')
text('sample-credit','Olaré · Setúbal · 34 s','The Kiln Rooms · 40 sec')
text('sample-heading','Veja o que posso criar para o seu negócio.','Here’s what I can make for your business.')
text('choose-label','Quero um vídeo como este','I want a video like this')
text('signup-heading','Vamos criar o seu vídeo?','Let’s make your video.')
text('back','← Voltar','← Back')

function watch(){
  if(!film.hasAttribute('src')){
    film.poster=asset+'.webp'
    film.src=asset+'.mobile.mp4'
    if(!base){
      const captions=document.createElement('track')
      captions.kind='captions'
      captions.srclang=t('pt-PT','en')
      captions.label=t('Português','English')
      captions.src=asset+'.vtt'
      film.append(captions)
    }
  }
  if(film.ended)film.currentTime=0
  film.play().catch(()=>{
    if(!film.error&&!el('sample').hidden&&film.paused){
      text('playback','Toque no vídeo para o ver com som.','Tap the video to play with sound.')
      el('playback').hidden=false
    }
  })
}
film.addEventListener('playing',()=>{el('playback').hidden=true})
film.addEventListener('error',()=>{
  text('playback','O exemplo não carregou. Pode continuar com o pedido.','The sample could not load. You can still continue.')
  el('playback').hidden=false
})
function show(view,play=false){
  if(view!=='sample')film.pause()
  for(const name of ['ticket','sample','signup'])el(name).hidden=view!==name
  document.body.dataset.view=view
  el('back').hidden=view==='ticket'||form.hidden
  if(play)watch()
  const heading=view==='ticket'?'headline':view+'-heading'
  el(heading).focus({preventScroll:true})
  window.scrollTo(0,0)
}
function advance(view){
  try{history.pushState({motion100:view},'',location.href)}catch{/* Use the in-page back button. */}
  show(view,view==='sample')
}
el('claim').onclick=()=>advance('sample')
el('choose').onclick=()=>advance('signup')
el('back').onclick=()=>{
  if(busy)return
  if(history.state?.motion100===document.body.dataset.view)history.back()
  else show(document.body.dataset.view==='signup'?'sample':'ticket')
}
window.addEventListener('popstate',e=>{
  if(form.hidden||busy)return
  show(['sample','signup'].includes(e.state?.motion100)?e.state.motion100:'ticket')
})
window.addEventListener('pagehide',()=>film.pause())
document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause()})

// Only this random retry key persists. Do not retain form contents in the browser.
function requestKey(){
  const key='baxhen.motion100.attempt'
  try{
    const previous=sessionStorage.getItem(key)
    if(/^[a-f0-9]{32}$/.test(previous))return previous
  }catch{/* Storage is optional in embedded browsers. */}
  const value=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  try{sessionStorage.setItem(key,value)}catch{/* In-memory retries still work. */}
  return value
}
const attempt=requestKey()
text('business-label','Nome do negócio','Business name')
text('city-label','Cidade','City')
text('social-label','Instagram ou site do negócio','Business Instagram or website')
input('business').placeholder=t('Ex. Café da Praça','e.g. Main Street Coffee')
input('city').placeholder=t(source==='lisboa'?'Lisboa':'Setúbal',source==='california'?'San Diego':'Miami')
input('social').placeholder=t('@negocio ou negocio.pt','@business or business.com')
text('consent','Represento este negócio e aceito o contacto por WhatsApp. Tenho 24 h a partir do primeiro pedido da Baxhen para enviar os materiais e validar o vídeo.','I represent this business and agree to WhatsApp contact. I have 24 hours from Baxhen’s first request to send materials and approve the video.')
text('next','O pedido fica guardado. No WhatsApp, toque em Enviar.','We’ll save your request. Just tap Send in WhatsApp.')
text('details-label','Condições e privacidade','Terms and privacy')
text('terms','Os primeiros 100 negócios com pedido válido recebem um vídeo cada, por ordem de inscrição, entre todos os países e idiomas. A inscrição e a lista de espera não iniciam o prazo. As 24 horas são seguidas e começam com o primeiro pedido de informações da Baxhen no WhatsApp. Se não enviar o material e validar a prévia a tempo, a vaga passa ao próximo negócio. Não é preciso comprar nada. Após a entrega, a avaliação, o depoimento e a indicação são opcionais. A divulgação exige autorização separada.',
  'The first 100 businesses with valid requests across all countries and languages get one video each, in registration order. Signing up or joining the waiting list doesn’t start the clock. You have 24 consecutive hours after Baxhen first asks for information on WhatsApp to send materials and approve the preview. If you miss the deadline, the spot passes to the next business. No purchase is required. Feedback, testimonials and referrals after delivery are optional. Sharing a testimonial requires separate permission.')
text('privacy','A Baxhen guarda o pedido na Netlify para gerir o vídeo e a fila de espera. A equipa pode receber os dados por email no Gmail. Mantemos os dados enquanto forem necessários para tratar o pedido e, se o autorizar, acompanhar o interesse nos nossos serviços. Propostas comerciais exigem a sua autorização separada. Ao continuar, o WhatsApp recebe o nome do negócio, a cidade, o Instagram ou site indicado e a referência do pedido para preparar a mensagem.',
  'Baxhen stores your request with Netlify to manage the video and waiting list. Our team may receive the details via Gmail. We keep your details for as long as needed to handle your request and, if you opt in, follow up on your interest in our services. Service proposals require separate permission. When you continue, WhatsApp receives your business name, city, Instagram handle or website, and request ID to prepare the message.')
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
  social:t('Indique o @ do Instagram ou o endereço do site. Basta um dos dois.','Enter your Instagram handle or website. Either one is enough.'),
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
  if(e.target.hasAttribute('aria-invalid')){
    e.target.removeAttribute('aria-invalid')
    el('error').hidden=true
  }
})
function whatsapp(phone,body){
  if(!/^[1-9]\d{7,14}$/.test(phone)||!body)throw Error('Missing destination')
  return 'https://wa.me/'+phone+'?text='+encodeURIComponent(body)
}
function result(r){
  const wait=r.status==='wait',box=el('result')
  const url=r.preview?null:whatsapp(r.phone,r.text)
  form.hidden=true
  el('back').hidden=true
  el('signup-heading').hidden=true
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
  if(!ready||busy||form.hidden||el('signup').hidden)return
  el('error').hidden=true
  const data=Object.fromEntries(new FormData(form))
  Object.assign(data,{lang,flow:'profile',attempt,contact:input('contact').checked,source})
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
      const check=t('Olá, Leo! Pode ajudar-me a verificar o meu pedido do vídeo de oferta?','Hi Leo! Could you check my free video request?')
      link.href=whatsapp((await res.json()).phone,check+'\n'+valid.business+' · '+valid.city+' · '+(valid.social||valid.url))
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
  if(full){
    text('claim-label','Ver exemplo e lista de espera','See sample and waitlist')
    text('choose-label','Quero entrar na lista de espera','Join the waiting list')
    text('signup-heading','Lista de espera','Waiting list')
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
  el('waiting').hidden=false
  text('waiting','Inscrições indisponíveis de momento.','Requests are currently unavailable.')
}
