export async function notifyRequest(request,recipient,config=process.env,transport=fetch) {
  if(!config.RESEND_API_KEY||!config.RESEND_FROM)return {sent:false,reason:'non configuré'};
  const response=await transport('https://api.resend.com/emails',{
    method:'POST',
    headers:{Authorization:'Bearer '+config.RESEND_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({
      from:config.RESEND_FROM,to:[recipient],reply_to:request.email,
      subject:'Nouvelle demande — Elgor Creative Hub',
      text:[request.name,request.email,request.phone,request.pole,request.type,'',request.message].join('\n')
    }),
    signal:AbortSignal.timeout(8000)
  });
  if(!response.ok)throw new Error('Notification e-mail indisponible.');
  return {sent:true};
}
