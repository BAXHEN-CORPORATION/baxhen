// The ticket campaign has ended. Stale tabs cannot enrol or create paid requests.
export default async function retired(){
  return Response.json({closed:true,error:'closed',pt:'/primeiro-video',en:'/first-video'},
    {status:410,headers:{'cache-control':'no-store'}})
}
