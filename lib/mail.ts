export const esc=(s:unknown)=>String(s??"").slice(0,2000).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]!));
export const owner=process.env.ORDER_RECEIVER_EMAIL||"daniel.kurtic@gmail.com";
export async function send(to:string,subject:string,html:string,reply_to?:string){
 const key=process.env.RESEND_API_KEY;
 if(!key){if(process.env.NODE_ENV==="production")throw new Error("Nedostaje RESEND_API_KEY");console.log({to,subject,html});return}
 const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
 body:JSON.stringify({from:process.env.MAIL_FROM||"onboarding@resend.dev",to,subject,html,reply_to})});
 if(!r.ok)throw new Error(await r.text());
}
