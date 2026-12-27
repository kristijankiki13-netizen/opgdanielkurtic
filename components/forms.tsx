"use client";
import {useState} from "react";
import {useCart} from "./shop";
import {eur} from "@/lib/data";
const F=({n,l,type="text",req=true,area=false}:{n:string;l:string;type?:string;req?:boolean;area?:boolean})=><label className="block">{l}{req?" *":""}{area?<textarea name={n} required={req} rows={4} className="input"/>:<input name={n} type={type} required={req} className="input"/>}</label>;
function useSend(url:string){
 const [state,set]=useState({busy:false,done:false,error:""});
 return {...state,async send(body:object){set({busy:true,done:false,error:""});try{const r=await fetch(url,{method:"POST",body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw new Error(j.error);set({busy:false,done:true,error:""});return true}catch(e:any){set({busy:false,done:false,error:e.message});return false}}}
}
export function OrderForm(){
 const {lines,total,clear}=useCart(),s=useSend("/api/order"),[delivery,setD]=useState("preuzimanje");
 if(s.done)return <p role="status" className="text-2xl">Hvala na narudžbi! Nazvat ćemo vas radi potvrde.</p>;
 if(!lines.length)return <p>Košarica je prazna. <a href="/proizvodi" className="underline">Pogledaj proizvode</a></p>;
 return <form className="space-y-4" onSubmit={async e=>{e.preventDefault();if(await s.send({...Object.fromEntries(new FormData(e.currentTarget)),delivery,items:lines.map((l:any)=>({slug:l.slug,qty:l.qty}))}))clear()}}>
  <ul>{lines.map((l:any)=><li key={l.slug}>{l.qty} × {l.name}: {eur(l.qty*l.price)}</li>)}</ul><p><b>Ukupno: {eur(total)}</b></p>
  <F n="name" l="Ime i prezime"/><F n="phone" l="Broj telefona" type="tel"/><F n="email" l="Email (za potvrdu)" type="email" req={false}/>
  <fieldset><legend>Preuzimanje ili dostava</legend>{[["preuzimanje","Osobno preuzimanje (Jastrebarsko)"],["dostava","Dostava – plaćanje pouzećem"]].map(([v,t])=><label key={v} className="mt-2 flex gap-2"><input type="radio" checked={delivery===v} onChange={()=>setD(v)}/>{t}</label>)}</fieldset>
  {delivery==="dostava"&&<F n="address" l="Adresa dostave"/>}<F n="note" l="Napomena" req={false} area/>
  <p className="rounded-lg bg-med/15 p-4">Plaćanje se ne vrši karticom na stranici. Nakon slanja narudžbe, kontaktirat ćemo vas telefonski kako bismo potvrdili narudžbu i dogovorili preuzimanje ili dostavu pouzećem.</p>
  <p className="text-sm">Slanjem narudžbe prihvaćate <a className="underline" href="/uvjeti-kupnje">Uvjete kupnje</a>. Pročitajte <a className="underline" href="/pravila-privatnosti">Pravila privatnosti</a>.</p>{s.error&&<p role="alert" className="text-red-700">{s.error}</p>}<button className="btn" disabled={s.busy}>{s.busy?"Šaljem…":"Pošalji narudžbu"}</button>
 </form>
}
export function ContactForm(){
 const s=useSend("/api/contact");
 if(s.done)return <p role="status">Poruka je poslana. Javit ćemo vam se.</p>;
 return <form className="space-y-4" onSubmit={e=>{e.preventDefault();s.send(Object.fromEntries(new FormData(e.currentTarget)))}}><F n="name" l="Ime"/><F n="email" l="Email" type="email"/><F n="phone" l="Telefon" type="tel" req={false}/><F n="message" l="Poruka" area/>{s.error&&<p role="alert" className="text-red-700">{s.error}</p>}<button className="btn" disabled={s.busy}>Pošalji poruku</button></form>
}
