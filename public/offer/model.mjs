export const choices = {
  video: {
    product: ['Mostrar um produto', 'Show a product'],
    service: ['Explicar um serviço', 'Explain a service'],
    process: ['Mostrar os bastidores', 'Go behind the scenes'],
    story: ['Contar a história da marca', 'Tell my brand story'],
    event: ['Divulgar uma novidade ou evento', 'Promote a launch or event'],
    advise: ['Quero uma sugestão', 'Help me choose']
  },
  pain: {
    discovery: ['Chegar a novos clientes', 'Reaching new customers'],
    social: ['Publicar no Instagram com regularidade', 'Posting regularly on Instagram'],
    site: ['Receber pedidos pelo site', 'Getting enquiries through my website'],
    service: ['Responder a tempo às mensagens', 'Replying to messages on time'],
    sales: ['Transformar pedidos de orçamento em vendas', 'Turning quotes into sales'],
    repeat: ['Fazer os clientes voltar', 'Bringing customers back'],
    other: ['Outra dificuldade', 'Something else'],
    unsure: ['Ainda não sei', 'I’m not sure yet']
  },
  site: {
    yes: ['Sim', 'Yes'], no: ['Não', 'No']
  },
  interest: {
    new: ['Gostava de criar um site', 'I’d like a new website'],
    redesign: ['Queria melhorar o site atual', 'I’d like to improve my site'],
    fine: ['Estou satisfeito com o meu site', 'My site works well for me'],
    none: ['Não é prioridade', 'Not a priority'],
    unsure: ['Ainda não sei', 'I’m not sure yet']
  }
}
export const follow = {
  discovery:['Como chegou até si o último cliente novo?', 'How did your last new customer find you?'],
  social:['O que impediu a última publicação que queria fazer?', 'What got in the way of the last post you planned?'],
  site:['Onde se perdeu o último pedido no site?', 'Where did the last enquiry get stuck on your website?'],
  service:['Na última vez que demorou a responder, o que aconteceu?', 'What happened the last time you were slow to reply?'],
  sales:['O que aconteceu depois do último orçamento que enviou?', 'What happened after you sent your last quote?'],
  repeat:['Como voltou a falar com o último cliente que comprou?', 'How did you follow up with your last customer?'],
  other:['O que aconteceu da última vez?', 'What happened last time?'],
  unsure:['Se pudesse simplificar uma tarefa, qual seria?', 'What’s one task you’d like to make easier?']
}
export const fields = {business:70,city:65,country:55,name:65,phone:26,email:150,social:175,other:170,url:200,focus:230,example:230}
export function normalize(value){
  return value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
}
export function webUrl(value){
  try{
    if(!value||/\s/.test(value)||/^(?!https?:)[a-z]+:/i.test(value))return ''
    const u=new URL(/^https?:\/\//i.test(value)?value:'https://'+value)
    if(!u.hostname.includes('.')||u.password||u.username||u.port||!/^https?:$/.test(u.protocol))return ''
    return u.hostname.replace(/^www\./,'').toLowerCase()+u.pathname.replace(/\/+$/,'').toLowerCase()
  }catch{return ''}
}
export function insta(value){
  const v=value.trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//,'').split(/[?#]/)[0].replace(/^@/,'').replace(/\/$/,'')
  return /^[a-z0-9_][a-z0-9_.]{0,29}$/.test(v)&&!v.includes('..')&&!v.endsWith('.')?v:''
}
// A leading @ always identifies Instagram. A bare domain is a website,
// so a handle containing dots can be entered unambiguously with @.
function profile(value){
  const instagramLink=/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com(?:[/?#]|$)/i.test(value)
  if(instagramLink||value.startsWith('@')||!value.includes('.')){
    let name=value
    if(instagramLink){
      const match=value.match(/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/([^/?#]+)\/?(?:[?#]\S*)?$/i)
      if(!match)return null
      name=match[1]
    }else if(!/^@?[\w.]+$/.test(value))return null
    const handle=insta(name)
    if(!handle||['p','reel','reels','stories','explore','direct','accounts','share'].includes(handle))return null
    return {social:'@'+handle,url:''}
  }
  if(!webUrl(value)||/[\s\\<>]/.test(value))return null
  const address=/^https?:\/\//i.test(value)?value:'https://'+value
  if(!/^https?:\/\/[^/?#@]+(?:[/?#]|$)/i.test(address))return null
  const u=new URL(address)
  const host=u.hostname.replace(/^www\./,'')
  if(!host.includes('.')||host.length>253||/(^|\.)instagram\.com$/.test(host))return null
  if(!host.split('.').every(part=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part)))return null
  if(!/\.(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/.test(host))return null
  const url=u.href===u.origin+'/'?u.origin:u.href
  if(url.length>fields.url)return null
  return {social:'',url}
}
// When a visitor supplies an international number it always overrides the
// visible local prefix. Neither phone nor campaign language proves the market.
export function localPrefix(value,lang){
  const digits=value.replace(/[ ()\s.-]/g,'')
  if(/^(\+|00|351\d{9}$|1\d{10}$)/.test(digits))return ''
  return lang==='pt'?'+351':'+1'
}
function quickPhone(value,lang){
  const number=localPrefix(value,lang)+value.replace(/[ ()\s.-]/g,'').replace(/^00/,'+')
  const international=number.startsWith('+')?number:'+'+number
  if(international.startsWith('+351')&&!/^\+351[1-9]\d{8}$/.test(international))return ''
  if(international.startsWith('+1')&&!/^\+1[2-9]\d{9}$/.test(international))return ''
  return international
}
export function clean(raw){
  const fail=field=>{throw Object.assign(new Error('Invalid field'),{field})}
  if(!raw||typeof raw!=='object'||raw.trap||!['pt','en'].includes(raw.lang))fail('form')
  const byProfile=raw.flow==='profile'||raw.flow==='instagram'
  const quick=byProfile||raw.flow==='quick'
  const d={lang:raw.lang}
  for(const [k,max] of Object.entries(fields)){
    if(byProfile&&k==='phone')continue
    const value=quick&&!['business','city',byProfile?'social':'phone'].includes(k)?'':raw[k]??''
    const limit=raw.flow==='profile'&&k==='social'?fields.url:max
    if(typeof value!=='string'||value.length>limit||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))fail(k)
    d[k]=value.trim().replace(/\s+/g,' ')
  }
  for(const key of quick?['business','city']:['business','city','country','name','focus']){
    if(normalize(d[key]).length<(key==='focus'?4:2))fail(key)
  }
  if(quick){
    if(raw.flow==='profile'){
      const parsed=profile(d.social)
      if(!parsed)fail('social')
      Object.assign(d,parsed)
    }else if(byProfile){
      const handle=insta(d.social)
      if(!handle||['p','reel','reels','stories','explore','direct','accounts','share'].includes(handle))fail('social')
      d.social='@'+handle
    }else{
      if(!/^[+\d ().-]+$/.test(d.phone))fail('phone')
      d.phone=quickPhone(d.phone,d.lang)
      if(!/^\+[1-9]\d{7,14}$/.test(d.phone))fail('phone')
    }
    if(raw.contact!==true)fail('contact')
    return {...d,flow:raw.flow,video:null,site:d.url?'yes':null,pain:null,interest:null,
      contact:true,consult:false,source:source(raw.source)}
  }
  if(!/^\+?[\d ()-]+$/.test(d.phone))fail('phone')
  d.phone=d.phone.replace(/[ ()-]/g,'').replace(/^00/,'+')
  if(!/^\+[1-9]\d{7,14}$/.test(d.phone))fail('phone')
  if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))fail('email')
  if(d.social&&!insta(d.social))fail('social')
  if(d.social)d.social='@'+insta(d.social)
  if(d.other&&!webUrl(d.other))fail('other')
  for(const [k,opts] of Object.entries(choices)){
    if(typeof raw[k]!=='string'||!Object.hasOwn(opts,raw[k]))fail(k)
    d[k]=raw[k]
  }
  if(d.site==='no'){
    d.url=''
    if(['redesign','fine'].includes(d.interest))fail('interest')
  }else if(!webUrl(d.url)||d.interest==='new')fail('url')
  if(raw.contact!==true)fail('contact')
  d.contact=true
  d.consult=raw.consult===true
  d.source=source(raw.source)
  return d
}
function source(value){
  return typeof value==='string'&&/^[a-zA-Z0-9_.-]{1,60}$/.test(value)?value:'direct'
}
export function businessKeys(d){
  const city=normalize(d.city)
  return ['local/'+normalize(d.business)+'/'+city,
    ...(d.social?['instagram/'+insta(d.social)]:[]),
    ...(d.other?['other/'+webUrl(d.other)]:[]),
    ...(d.url?['web/'+webUrl(d.url).split('/')[0]]:[])]
}
export function message(d,answer){
  const en=d.lang==='en', tx=(a,b)=>en?b:a, choice=k=>choices[k][d[k]][+en]
  const wait=answer.status==='wait'
  const first=wait
    ?tx('Olá, Leo! Vi que as 100 vagas já foram preenchidas. Gostaria de receber o vídeo se surgir uma oportunidade.','Hi Leo! I saw that all 100 spots are taken. I’d still love a video if a spot opens up.')
    :tx('Olá, Leo! Fiz o pedido do vídeo de oferta para o meu negócio.','Hi Leo! I’ve requested a free video for my business.')
  if(d.flow==='profile'||d.flow==='instagram'){
    const reference=d.url?tx('Site ','Website ')+d.url:'Instagram '+d.social
    return first+'\n'+d.business+' · '+d.city+'\n'+reference+'\nBaxhen #'+answer.id
  }
  if(d.flow==='quick')return first+'\n'+d.business+' · '+d.city+'\nBaxhen #'+answer.id
  return [first,'#'+answer.id+' · '+d.name+' · '+d.business+' · '+d.city+', '+d.country,
    tx('Vídeo','Video')+' — '+choice('video')+' · '+d.focus,
    tx('Desafio','Challenge')+' — '+choice('pain'),
    d.example, [d.social,d.other].filter(Boolean).join(' · '),
    (d.url||tx('Sem site','No website'))+' · '+choice('interest'),
    tx('Tenho 24 horas seguidas desde o primeiro pedido da Baxhen pelo WhatsApp para enviar os materiais e validar a prévia.','I have 24 hours from Baxhen’s first request on WhatsApp to send materials and approve the preview.'),
    d.consult?tx('Também quero conversar sobre possíveis soluções.','I’d also like to discuss possible solutions.'):tx('Contacto apenas sobre o vídeo.','Please contact me about the video only.')
  ].filter(Boolean).join('\n')
}
