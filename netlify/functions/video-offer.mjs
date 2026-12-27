import { getStore } from '@netlify/blobs'
import {storeName} from '../../lib/campaign.mjs'
import { handle } from '../../lib/intake.mjs'
export const config={rateLimit:{windowLimit:25,windowSize:60,aggregateBy:['ip','domain']}}
export default async function endpoint(request,context) {
  const origin='https://www.baxhen.com'
  if(request.method==='GET'&&context?.deploy?.context==='production'&&new URL(request.url).origin===origin&&
     (process.env.VIDEO_OFFER_ENABLED!=='1'||!process.env.VIDEO_OFFER_WHATSAPP)){
    return Response.json({preview:true,review:true,full:false},{headers:{'cache-control':'no-store'}})
  }
  if(process.env.VIDEO_OFFER_ENABLED!=='1'||context?.deploy?.context!=='production'||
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
  return handle(request,{store,send,phone:process.env.VIDEO_OFFER_WHATSAPP})
}
