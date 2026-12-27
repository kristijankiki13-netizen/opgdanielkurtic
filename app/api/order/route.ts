import {eur} from "@/lib/data";
import {getProducts} from "@/lib/content";
import {send,esc,owner} from "@/lib/mail";
export async function POST(req:Request){
 try{
  const d=await req.json();const products=await getProducts();
  const pickup=d.delivery==="preuzimanje";
  // cijene se računaju na poslužitelju
  const items=(Array.isArray(d.items)?d.items:[]).flatMap((i:any)=>{const p=products.find(x=>x.slug===i.slug);const q=Math.floor(Number(i.qty));return p&&p.inStock!==false&&q>0&&q<100?[{...p,q}]:[]});
  if(!d.name?.trim()||!d.phone?.trim()||!items.length||(!pickup&&!d.address?.trim()))return Response.json({error:"Nedostaju obavezni podaci."},{status:400});
  const list=`<ul>${items.map((i:any)=>`<li>${i.q} × ${i.name} (${i.unit}): ${eur(i.q*i.price)}</li>`).join("")}</ul><p><b>Ukupno: ${eur(items.reduce((s:number,i:any)=>s+i.q*i.price,0))}</b></p>`;
  const info=`<p>${esc(d.name)}<br>${esc(d.phone)}<br>${esc(d.email)}<br>${pickup?"Osobno preuzimanje (Jastrebarsko)":"Dostava, plaćanje pouzećem: "+esc(d.address)}<br>Napomena: ${esc(d.note)}</p>`;
  await send(owner,"Nova narudžba",`<h2>Nova narudžba</h2>${info}${list}`,d.email||undefined);
  if(d.email)await send(d.email,"Vaša narudžba, OPG Daniel Kurtić",`<p>Hvala! Nazvat ćemo vas radi potvrde.</p>${list}`,owner).catch(console.error);
  return Response.json({ok:true});
 }catch(e){console.error(e);return Response.json({error:"Slanje nije uspjelo. Nazovite nas na 099 512 1 512."},{status:500})}
}
