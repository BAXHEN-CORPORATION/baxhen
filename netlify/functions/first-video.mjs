import {getStore} from '@netlify/blobs'
import {intake,storeName} from '../../lib/first-video.mjs'
import {businessWhatsApp} from '../../lib/motion100-release.mjs'

export const config={rateLimit:{windowLimit:25,windowSize:60,aggregateBy:['ip','domain']}}
const origin='https://www.baxhen.com'
export default async function endpoint(request,context){
  if(context?.deploy?.context!=='production'||new URL(request.url).origin!==origin||
     process.env.FIRST_VIDEO_ENABLED==='0'||(request.method==='POST'&&request.headers.get('origin')!==origin)){
    return Response.json({error:'offline'},{status:403,headers:{'cache-control':'no-store'}})
  }
  async function send(fields){
    const res=await fetch(origin+'/__video-100.html',{
      method:'POST',body:new URLSearchParams(fields),redirect:'manual',
      headers:{'content-type':'application/x-www-form-urlencoded'},signal:AbortSignal.timeout(7000)
    })
    return res.ok||res.status===303
  }
  const store=getStore({name:storeName,consistency:'strong'})
  return intake(request,{store,send,phone:businessWhatsApp,waitUntil:context.waitUntil?.bind(context)})
}
