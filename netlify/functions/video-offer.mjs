import {accepting,businessWhatsApp} from '../../lib/motion100-release.mjs'
import { getStore } from '@netlify/blobs'
import {storeName} from '../../lib/campaign.mjs'
import { handle } from '../../lib/intake.mjs'
export const config={rateLimit:{windowLimit:25,windowSize:60,aggregateBy:['ip','domain']}}
export default async function endpoint(request,context) {
  const origin='https://www.baxhen.com'
  if(request.method==='GET'&&context?.deploy?.context==='production'&&new URL(request.url).origin===origin&&
     (!accepting||!businessWhatsApp)){
    return Response.json({preview:true,review:true,full:false},{headers:{'cache-control':'no-store'}})
  }
  if(!accepting||context?.deploy?.context!=='production'||
     new URL(request.url).origin!==origin||
     (request.method==='POST'&&request.headers.get('origin')!==origin)){
    return Response.json({error:'offline'},{status:403,headers:{'cache-control':'no-store'}})
  }
  const store=getStore({name:storeName,consistency:'strong'})
  async function send(fields){
    const res=await fetch(origin+'/__video-100.html',{
      method:'POST',body:new URLSearchParams(fields),redirect:'manual',
      headers:{'content-type':'application/x-www-form-urlencoded'},signal:AbortSignal.timeout(7000)
    })
    return res.ok||res.status===303
  }
  const waitUntil=context.waitUntil?.bind(context)
  return handle(request,{store,send,phone:businessWhatsApp,waitUntil})
}
