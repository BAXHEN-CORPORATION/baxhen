const $=q=>document.querySelector(q)
const en=document.documentElement.lang==='en'
const t=(pt,eng)=>en?eng:pt
const params=new URLSearchParams(location.search)
const api='/.netlify/functions/first-video'
const quotedCents=Number($('#lead').dataset.quotedCents)
const form=$('#lead'),dialog=$('dialog'),film=$('video'),send=form.querySelector('button')
const selected=()=>$('input[name=service]:checked')
const service=()=>selected().closest('label').querySelector('strong').textContent
const preview=location.hostname==='127.0.0.1'||location.hostname==='localhost'
const screens=[$('#offer'),$('#request'),$('#result')]
let busy=false
function show(which){
  for(const s of screens)s.hidden=s!==which
  document.querySelector('details').open=false
  window.scrollTo(0,0)
  which.querySelector('h1,h2').focus({preventScroll:true})
}
if(params.get('type')==='clip')$('input[value=clip]').checked=true
function request(){
  const creator=selected().value==='clip'
  $('#summary').textContent=service()+t(' · '+quotedCents/100+' €',' · €'+quotedCents/100)
  $('#who').textContent=creator?t('Nome ou canal','Name or channel'):t('Nome do negócio','Business name')
  form.elements.business.autocomplete=creator?'name':'organization'
  $('#error').hidden=true
  show($('#request'))
}
$('#back').onclick=()=>show($('#offer'))
$('#start').onclick=request
for(const button of document.querySelectorAll('.play')){
  button.onclick=()=>{
    const choice=button.parentElement.querySelector('input')
    choice.checked=true
    const base=button.dataset.video
    $('#credit').textContent=button.dataset.credit
    film.poster=base+'.webp'
    film.src=base+'.mobile.mp4'
    const track=document.createElement('track')
    track.kind='captions'
    track.label=t('Português','English')
    track.srclang=t('pt','en')
    const translate=en&&choice.value==='clip'
    track.src=translate?'/start27/gilmara-en.vtt':base+'.vtt'
    track.default=translate
    film.replaceChildren(track)
    dialog.showModal()
    film.play().catch(()=>{})
  }
}
$('#close').onclick=()=>dialog.close()
$('#like').onclick=()=>{dialog.close();request()}
dialog.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.replaceChildren();film.load()})
const problems={
  business:t('Indique um nome com pelo menos duas letras ou números.','Enter a name with at least two letters or digits.'),
  city:t('Indique a sua cidade.','Enter your city.'),
  social:t('Use um perfil de Instagram com @ ou o endereço do site.','Enter an Instagram @handle or a website address.'),
  contact:t('Confirme o contacto pelo WhatsApp.','Confirm contact on WhatsApp.'),
  price:t('O preço mudou. Atualize a página antes de continuar.','The price changed. Refresh the page before continuing.'),
  conflict:t('Confirme os dados e tente novamente.','Check your details and try again.'),
  offline:t('O pedido não foi confirmado. Tente novamente ou escreva para baxhentech@gmail.com.','We could not confirm your request. Try again or email baxhentech@gmail.com.')
}
function makeKey(){
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
}
const storageKey='bx.first.2027.'+t('pt','en')
let attempt=makeKey()
try{attempt=sessionStorage.getItem(storageKey)||attempt}catch{}
function persist(){try{sessionStorage.setItem(storageKey,attempt)}catch{}}
persist()
function err(field){
  $('#error').textContent=problems[field]||problems.offline
  $('#error').hidden=false
  const control=form.elements.namedItem(field)
  if(control?.focus)control.focus()
}
form.onsubmit=async e=>{
  e.preventDefault()
  if(busy)return
  const payload={...Object.fromEntries(new FormData(form)),attempt,contact:form.elements.contact.checked,
    campaign:'first-2027',quotedCents,service:selected().value,lang:t('pt','en'),source:params.get('utm_content')||'direct'}
  const tab=$('#back')
  busy=true;send.disabled=tab.disabled=true;$('#error').hidden=true
  const timer=new AbortController()
  const timeout=setTimeout(()=>timer.abort(),16000)
  try{
    const reply=await fetch(api,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),signal:timer.signal})
    const data=await reply.json()
    if(!reply.ok){
      if(data.error==='conflict'){attempt=makeKey();persist()}
      return err(data.error)
    }
    if(!data.id||!data.text||!/^\d{8,15}$/.test(data.phone)||!Number.isSafeInteger(data.amountCents)||data.amountCents<=0||data.amountCents>quotedCents||data.currency!=='EUR')throw Error('response')
    $('#ref').textContent='Baxhen #'+data.id+t(' · '+data.amountCents/100+' €',' · €'+data.amountCents/100)
    const link='https://wa.me/'+data.phone+'?text='+encodeURIComponent(data.text)
    show($('#result'))
    if(preview){
      $('#endnote').textContent=data.text
      $('#whatsapp').hidden=true
    }else{
      $('#whatsapp').href=link
      location.assign(link)
    }
  }catch{err('offline')}
  finally{clearTimeout(timeout);send.disabled=tab.disabled=busy=false}
}
send.disabled=false
