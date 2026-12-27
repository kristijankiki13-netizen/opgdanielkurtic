import {send,esc,owner} from "@/lib/mail";
export async function POST(req:Request){
 try{
  const d=await req.json();
  if(!d.name?.trim()||!d.email?.trim()||!d.message?.trim())return Response.json({error:"Ispunite ime, email i poruku."},{status:400});
  await send(owner,"Upit s web stranice",`<p>${esc(d.name)}<br>${esc(d.email)}<br>${esc(d.phone)}</p><p>${esc(d.message)}</p>`,d.email);
  return Response.json({ok:true});
 }catch(e){console.error(e);return Response.json({error:"Slanje nije uspjelo. Nazovite nas na 099 512 1 512."},{status:500})}
}
