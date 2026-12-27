import {choices,follow,fields,clean,message} from './model.mjs'
const el=id=>document.getElementById(id)
const en=document.documentElement.lang==='en'
const t=(a,b)=>en?b:a
const lang=t('pt','en'), form=el('form')
const query=new URLSearchParams(location.search)
const api='/.netlify/functions/video-offer'
const text=(id,pt,eng)=>{el(id).textContent=t(pt,eng)}
for(const a of document.querySelectorAll('nav a')){
  if(a.lang===lang)a.setAttribute('aria-current','page')
  const src=query.get('utm_content')
  if(src&&/^[\w.-]{1,60}$/.test(src))a.search='?utm_content='+src
}
text('label','Baxhen · pequenos negócios','Baxhen · small businesses')
el('headline').innerHTML=t('O seu negócio em <em>vídeo.</em>','Your business in <em>motion.</em>')
text('promise','Sou o Leo, da Baxhen. Vou criar 100 vídeos verticais para o Instagram, um por negócio.','I’m Leo from Baxhen. I’m making 100 vertical videos for Instagram, one per small business.')
text('terms','Não paga pelo vídeo. As vagas são partilhadas entre todos os países e idiomas, por ordem de inscrição válida. Tudo pelo WhatsApp. Tem 24 horas seguidas desde o meu primeiro pedido de informações para enviar os materiais e validar o vídeo. Se o prazo terminar, a vaga passa ao próximo da lista.','No payment required. One video per business, in order of valid requests across all countries and languages. We’ll use WhatsApp throughout. You have 24 consecutive hours from my first request for information to send materials and approve the video. After that, the spot goes to the next business waiting.')
text('ticker','VÍDEOS','VIDEOS')
text('work','Ver vídeos da Baxhen ↗','See videos by Baxhen ↗')
el('work').href='https://www.baxhen.com/portfolio?lang='+lang
text('preview','TESTE LOCAL','LOCAL TEST')
const optional=t('opcional','optional')
function field(id,label,placeholder='',type='text',required=false,auto='off'){
 const attr=' name="'+id+'" maxlength="'+fields[id]+'" autocomplete="'+auto+'" placeholder="'+placeholder+'" '+(required?'required':'')
 return '<label class="field" id="f-'+id+'"><span>'+label+(required?'':' <small>('+optional+')</small>')+'</span>'+(type==='area'?'<textarea rows="2" '+attr+'></textarea>':'<input type="'+type+'" '+attr+'>')+'</label>'
}
function options(key,label,short=false){
 return '<fieldset><legend>'+label+'</legend><div class="grid '+(short?'short':'')+'">'+
 Object.entries(choices[key]).map(([code,labels])=>'<label class="option"><input type="radio" name="'+key+'" value="'+code+'" required>'+labels[+en]+'</label>').join('')+'</div></fieldset>'
}
function panel(title,hint,body){return '<div class="panel" hidden><h2 tabindex="-1">'+title+'</h2><p class="hint">'+hint+'</p>'+body+'</div>'}
el('panels').innerHTML=[
 panel(t('O que vamos mostrar?','What should we show?'),t('Basta uma ideia. Se tiver dúvidas, eu ajudo a escolher.','An idea is enough. If you’re unsure, I can help you choose.'),
 field('business',t('Nome do negócio','Business name'),t('Ex. Oficina do Sado','e.g. Harbour Workshop'),'text',true,'organization')+
 '<div class="twins">'+field('city',t('Cidade','City'),t('Setúbal','Bristol'),'text',true,'address-level2')+
 field('country',t('País','Country'),t('Portugal','United Kingdom'),'text',true,'country-name')+'</div>'+
 options('video',t('Que tipo de vídeo gostaria de receber?','What kind of video would you like?'))+
 field('focus',t('O que gostaria que as pessoas conhecessem?','What would you like people to discover?'),t('Ex. Restauramos móveis antigos à mão.','e.g. We restore old furniture by hand.'),'area',true)),
 panel(t('Onde sente mais dificuldade?','What’s getting in the way?'),t('Escolha a principal. A resposta ajuda a orientar o vídeo e não altera a ordem dos pedidos.','Pick the most important one. Your answer helps shape the video and won’t affect your place.'),
 options('pain',t('O maior desafio neste momento','Your biggest challenge today'))+
 field('example','',t('Uma frase, sem dados dos seus clientes.','One sentence, without customer details.'),'area')+
 options('site',t('Já tem um site?','Do you have a website?'),true)+
 field('url',t('Endereço do site','Website address'),'www.example.com','text',true)+
 '<label class="field" id="interestField"><span>'+t('Em relação ao site, o que prefere?','What would you like to do about your website?')+'</span><select name="interest" required></select></label>'),
 panel(t('Como posso falar consigo?','How can I reach you?'),t('Um contacto válido ajuda-me a combinar os detalhes e a data de entrega. Indique apenas perfis públicos.','I’ll use your contact details to agree on the brief and delivery date. Only share public profiles.'),
 field('name',t('O seu nome','Your name'),'','text',true,'name')+
 '<div class="twins">'+field('phone',t('WhatsApp com indicativo','WhatsApp with country code'),t('+351 9XX XXX XXX','+44 …'),'tel',true,'tel')+field('email','Email','nome@example.com','email',false,'email')+'</div>'+
 '<div class="twins">'+field('social','Instagram','@'+t('negocio','business'))+field('other',t('Outra rede social','Other social profile'),'https://…')+'</div>'+
 '<label class="check"><input name="contact" type="checkbox" required>'+t('Represento este negócio. Aceito o contacto por WhatsApp, as 24 horas seguidas a partir do primeiro pedido de informações da Baxhen e a passagem da vaga ao próximo se faltar a minha resposta ou validação.','I represent this business. I agree to WhatsApp contact and the 24-hour deadline from Baxhen’s first request for information. If I miss the deadline for my details or approval, my spot passes to the next business.')+'</label>'+
 '<label class="check"><input name="consult" type="checkbox">'+t('Também quero que o Leo me contacte com sugestões de serviços para o desafio que indiquei. É opcional.','I’d also like Leo to contact me about services for the challenge I selected. This is optional.')+'</label>'+
 '<details><summary>'+t('Condições e privacidade','Terms and privacy')+'</summary><p>'+t('É necessário um contacto válido e uma descrição do que pretende promover. A ordem é a do registo no servidor. A inscrição e a espera não iniciam o prazo. Verificamos os dados e fazemos a entrega pelo WhatsApp. Depois de entregar o vídeo, pedimos uma avaliação opcional. Também pode optar por dar um depoimento ou recomendar a Baxhen. Qualquer divulgação do depoimento depende de autorização separada. Não é preciso comprar outro serviço.','We need a valid contact and a description of what you want to promote. Server registration determines order. Signing up or waiting does not start the clock. We verify details and deliver via WhatsApp. After delivery, we invite you to rate your experience. Feedback, testimonials and referrals are optional. We need separate permission to share your testimonial. No extra purchase is required.')+'</p><p>'+
 t('A Baxhen guarda o pedido na Netlify para gerir o vídeo e a fila de espera. A equipa pode receber os dados por email no Gmail. Mantemos os dados enquanto forem necessários para tratar o pedido e, se o autorizar, acompanhar o interesse nos nossos serviços. O contacto comercial depende da sua escolha. Ao abrir o WhatsApp, partilha com esse serviço o resumo apresentado. Pode abrir a conversa mais tarde.','Baxhen stores your request with Netlify to manage the video and waiting list. Our team may receive the details via Gmail. We keep your details for as long as needed to handle your request and, if you opt in, follow up on your interest in our services. Service proposals depend on your choice. Opening WhatsApp shares the displayed summary with that service. You can open the chat later.')+'</p><p>'+
 t('Para consultar, corrigir, retirar a autorização ou apagar os seus dados, escreva para ','For access, corrections, withdrawal or deletion, email ')+'<a href="mailto:baxhentech@gmail.com">baxhentech@gmail.com</a>.</p></details>')
].join('')
const panels=[...document.querySelectorAll('.panel')]
let step=0, full=false, ready=false, busy=false, demo=false, review=false
const inputs=key=>[...form.querySelectorAll('[name="'+key+'"]')]
const value=key=>form.elements.namedItem(key).value
function conditional(){
 const s=value('site')
 el('f-url').hidden=s!=='yes'
 inputs('url')[0].disabled=s!=='yes'
 el('interestField').hidden=!s
 const select=inputs('interest')[0]
 if(select.dataset.site!==s){
   select.dataset.site=s
   const keys=s==='yes'?['redesign','fine','none','unsure']:['new','none','unsure']
   select.replaceChildren(new Option(t('Escolher…','Choose…'),''),...keys.map(k=>new Option(choices.interest[k][+en],k)))
 }
 select.disabled=!s
 const pain=value('pain')
 el('f-example').hidden=!pain
 if(pain)el('f-example').querySelector('span').textContent=follow[pain][+en]+' ('+optional+')'
}
function display(focus=true){
 panels.forEach((p,i)=>{p.hidden=i!==step})
 conditional()
 el('steps').innerHTML='<small>'+t('PASSO ','STEP ')+(step+1)+' / 3</small>'+[0,1,2].map(n=>'<i class="'+(n<=step?'on':'')+'"></i>').join('')
 el('back').hidden=!step
 text('back','Voltar','Back')
 el('submit').textContent=step<2?t('Continuar →','Continue →'):review?t('Ver exemplo de mensagem','Preview message'):full?t('Entrar na lista de espera','Join waiting list'):t('Pedir o meu vídeo','Request my video')
 el('submit').disabled=!ready||busy
 if(focus){panels[step].querySelector('h2').focus({preventScroll:true});el('steps').scrollIntoView({block:'start'})}
}
function error(msg){el('error').textContent=msg;el('error').hidden=false}
function fail(field){
 const elem=inputs(field)[0]
 if(!elem)return error(t('Não foi possível guardar. Tente novamente.','Could not save your request. Please try again.'))
 step=panels.findIndex(p=>p.contains(elem));display()
 const tips={phone:t('Inclua o indicativo com + e o número completo.','Include +, country code and full phone number.'),social:t('Indique o @ ou link do perfil de Instagram.','Enter an Instagram handle or profile link.'),url:t('Indique um site válido.','Enter a valid website.'),other:t('Indique o link público do perfil.','Enter a public profile link.'),focus:t('Descreva em poucas palavras o que quer promover.','Describe what you would like to promote.')}
 const msg=tips[field]||t('Verifique este campo.','Please check this field.')
 error(msg);elem.setCustomValidity(msg);elem.reportValidity();elem.focus()
}
form.noValidate=true
form.addEventListener('input',e=>{e.target.setCustomValidity('');el('error').hidden=true;conditional()})
el('back').onclick=()=>{if(!busy){step--;el('error').hidden=true;display()}}
function result(r){
 const wait=r.status==='wait',box=el('result')
 form.hidden=true;el('waiting').hidden=true;box.hidden=false
 const add=(tag,txt,cls='')=>{const a=document.createElement(tag);a.textContent=txt;a.className=cls;box.append(a);return a}
 add('span',(r.preview?t('SIMULAÇÃO','SIMULATION'):'BAXHEN')+' · '+r.id,'ref')
 if(review){
   add('h2',t('Exemplo de mensagem','Sample message'))
   add('p',t('Esta prévia não guarda dados, não reserva uma vaga e não envia mensagens.','This preview does not store details, reserve a spot or send messages.'))
   add('pre',r.text)
   const restart=add('a',t('Voltar ao formulário','Back to the form'),'action')
   restart.href=location.pathname
   box.focus();box.scrollIntoView({block:'start'})
   return
 }
 add('h2',wait?t('Está na lista de espera.','You’re on the waiting list.'):t('Vaga reservada.','Your spot is reserved.'))
 if(!r.fresh)add('p',t('Este pedido já estava registado. Mantive a posição original.','This request was already registered. Your original place is unchanged.'))
 add('p',wait?t('As 100 vagas já foram preenchidas. Faço cada vídeo pessoalmente. Se surgir uma vaga, contacto os negócios por ordem de inscrição. Ainda não há garantia de vídeo e o prazo não começou.','All 100 spots are taken. I make every video myself. If a spot opens up, I’ll contact businesses in order. A video isn’t guaranteed and your clock hasn’t started.'):r.started?t('O seu prazo mantém-se. Consulte a primeira mensagem da Baxhen no WhatsApp.','Your deadline is unchanged. Check Baxhen’s first WhatsApp request.'):t('As 24 horas começam quando eu enviar o primeiro pedido de informações pelo WhatsApp. Envie os materiais e valide a prévia dentro desse prazo. Depois de aprovar a prévia, recebe o vídeo final pelo WhatsApp.','Your 24 hours start when I first ask for information on WhatsApp. Send the materials and approve the preview within that time. Once you approve the preview, I’ll send the finished video on WhatsApp.'))
 if(r.preview)add('p',t('Teste local. Não foi enviado nenhum email ou WhatsApp.','Local test. No email or WhatsApp message was sent.'),'note')
 if(!r.preview&&r.mail==='retry')add('p',t('O pedido ficou guardado. Para avisar o Leo agora, use o WhatsApp.','Your request is saved. To let Leo know now, use WhatsApp.'),'note')
 if(!r.preview)add('p',t('A mensagem está pronta. Abra o WhatsApp e toque em Enviar. O seu pedido já ficou guardado.','Your message is ready. Open WhatsApp and tap Send. Your request is already saved.'),'info')
 add('pre',r.text)
 const wa=add('a',t('Abrir WhatsApp →','Open WhatsApp →'),'action')
 wa.href='https://wa.me/'+r.phone+'?text='+encodeURIComponent(r.text)
 wa.rel='noopener noreferrer';wa.target='_blank'
 if(r.preview){
   wa.removeAttribute('href')
   wa.textContent=t('Prévia para +','Preview for +')+r.phone
   const details=add('details','')
   const summary=document.createElement('summary');summary.textContent=t('Ver email interno simulado','View simulated internal email')
   const pre=document.createElement('pre');pre.textContent=Object.entries(r.exampleMail).slice(1).map(([k,v])=>k+' — '+v).join('\n')
   details.append(summary,pre)
 }
 box.focus();box.scrollIntoView({block:'start'})
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(!ready||busy)return
 el('error').hidden=true
 for(const c of panels[step].querySelectorAll('input,textarea,select'))if(!c.reportValidity())return
 if(step<2){step++;return display()}
 const data=Object.fromEntries(new FormData(form))
 Object.assign(data,{lang,contact:!!data.contact,consult:!!data.consult,source:query.get('utm_content')||'direct'})
 try{
  const valid=clean(data)
  if(review){
    const sample={preview:true,id:'DEMO',status:'reserved'}
    return result({...sample,text:message(valid,sample)})
  }
 }catch(e){return fail(e.field)}
 busy=true;el('submit').disabled=true;text('submit','A guardar…','Saving…')
 try{
  const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)})
  if(res.status===409)return error(t('Já existe um pedido para este negócio. Contacte a Baxhen para verificar os dados.','We already have a request for this business. Contact Baxhen to check the details.')+' baxhentech@gmail.com')
  if(res.status===422)return fail((await res.json()).error)
  if(!res.ok)throw Error()
  result(await res.json())
 }catch{error(t('Não conseguimos confirmar o registo. Tente de novo com os mesmos dados.','We could not confirm your request. Please retry with the same details.'))}
 finally{busy=false;if(!form.hidden)display(false)}
}
display(false)
try{
 const res=await fetch(api,{cache:'no-store',signal:AbortSignal.timeout(8000)})
 if(!res.ok)throw Error()
 const state=await res.json()
 full=state.full;demo=state.preview;review=state.review===true
 if(review){
  text('preview','PRÉVIA','PREVIEW')
  el('waiting').hidden=false
  text('waiting','Prévia do formulário. Teste com dados fictícios. As inscrições ainda não abriram.','Form preview. Try it with sample details. Applications are not open yet.')
 }
 if(demo)el('preview').hidden=false
 if(full){
  el('waiting').hidden=false
  text('waiting','As 100 vagas foram preenchidas. Pode deixar o pedido na lista de espera, sem garantia de oferta.','All 100 spots are taken. You can still join the waiting list. A free video is not guaranteed.')
 }
 ready=true;display(false)
}catch{error(t('As inscrições estão temporariamente indisponíveis. Atualize a página mais tarde.','Requests are temporarily unavailable. Please try again later.'))}
