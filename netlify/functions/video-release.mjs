import {accepting} from '../../lib/motion100-release.mjs'
import {getStore} from '@netlify/blobs'
import {storeName,sweep} from '../../lib/campaign.mjs'

// Promote in order. Never initiate a conversation or start a new deadline here.
export const config={schedule:'*/5 * * * *'}
export default async function release(request,context){
  if(accepting&&context?.deploy?.context==='production'){
    await sweep(getStore({name:storeName,consistency:'strong'}))
  }
  return new Response(null,{status:204})
}
