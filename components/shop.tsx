"use client";
import {createContext,useContext,useEffect,useState} from "react";
import Link from "next/link";
import {ShoppingBag,X} from "lucide-react";
import {products,eur,Product} from "@/lib/data";
type Items=Record<string,number>;
const Ctx=createContext<any>(null);
export const useCart=()=>useContext(Ctx);
export function Shell({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<Items>({}),[ready,setReady]=useState(false),[open,setOpen]=useState(false);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("kosarica")||"{}"))}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem("kosarica",JSON.stringify(items))}catch{}},[items,ready]);
 const set=(s:string,q:number)=>setItems(o=>{const n={...o};q>0?n[s]=Math.min(q,99):delete n[s];return n});
 const lines=products.filter(p=>items[p.slug]).map(p=>({...p,qty:items[p.slug]}));
 const total=lines.reduce((s,l)=>s+l.qty*l.price,0),count=lines.reduce((s,l)=>s+l.qty,0);
 const add=(s:string,q=1)=>{set(s,(items[s]||0)+q);setOpen(true)};
 return <Ctx.Provider value={{lines,total,add,clear:()=>setItems({})}}>
  <header className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
   <Link href="/" className="mr-auto font-serif text-xl">OPG Daniel Kurtić</Link>
   <nav className="order-last flex w-full gap-4 text-sm md:order-none md:w-auto">{[["/","Početna"],["/proizvodi","Proizvodi"],["/o-nama","O nama"],["/kontakt","Kontakt"]].map(([h,t])=><Link key={h} href={h} className="hover:text-maslina">{t}</Link>)}</nav>
   <button onClick={()=>setOpen(true)} aria-label={`Košarica, ${count} artikala`} className="flex gap-1"><ShoppingBag/>{count}</button>
  </header>
  <main>{children}</main>
  <footer className="mt-20 bg-maslina py-10 text-krem"><div className="wrap space-y-1"><p className="font-serif text-xl">OPG Daniel Kurtić</p><p>Bukovac Svetojanski 33c, 10450 Jastrebarsko</p><p><a href="tel:+385995121512">+385 99 5121 512</a></p><p><a href="mailto:daniel.kurtic@gmail.com">daniel.kurtic@gmail.com</a></p></div></footer>
  {open&&<div className="fixed inset-0 z-20 bg-black/40" onClick={()=>setOpen(false)}>
   <aside role="dialog" aria-label="Košarica" onClick={e=>e.stopPropagation()} className="ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-krem p-6">
    <div className="flex justify-between"><h2 className="text-2xl">Košarica</h2><button autoFocus onClick={()=>setOpen(false)} aria-label="Zatvori"><X/></button></div>
    {!lines.length&&<p className="mt-6">Košarica je prazna.</p>}
    {lines.map(l=><div key={l.slug} className="border-b py-4"><p>{l.name} ({l.unit})</p><div className="mt-2 flex items-center gap-3">
     <button className="h-8 w-8 border" aria-label="Manje" onClick={()=>set(l.slug,l.qty-1)}>−</button>{l.qty}<button className="h-8 w-8 border" aria-label="Više" onClick={()=>set(l.slug,l.qty+1)}>+</button>
     <button className="text-sm underline" onClick={()=>set(l.slug,0)}>Ukloni</button><b className="ml-auto">{eur(l.qty*l.price)}</b></div></div>)}
    {!!lines.length&&<><p className="my-5 text-xl">Ukupno: <b>{eur(total)}</b></p><Link href="/narudzba" onClick={()=>setOpen(false)} className="btn text-center">Dovrši narudžbu</Link></>}
   </aside></div>}
 </Ctx.Provider>
}
export function Add({slug,qty=1}:{slug:string;qty?:number}){const {add}=useCart();return <button className="btn" onClick={()=>add(slug,qty)}>Dodaj u košaricu</button>}
export function Buy({slug}:{slug:string}){const [q,setQ]=useState(1);return <div className="flex gap-3"><input aria-label="Količina" type="number" min={1} max={99} value={q} onChange={e=>setQ(Math.max(1,Math.floor(+e.target.value)||1))} className="input !mt-0 !w-20"/><Add slug={slug} qty={q}/></div>}
function Card({p}:{p:Product}){return <article className="flex flex-col items-start gap-2"><Link href={`/proizvodi/${p.slug}`} className="w-full"><div role="img" aria-label={`Fotografija: ${p.name}`} className="aspect-[4/5] w-full rounded-t-full bg-gradient-to-b from-med/60 to-med/10"/><h3 className="mt-3 text-xl">{p.name}</h3></Link><p className="text-sm">{p.short}</p><p className="mt-auto">{p.unit}, <b>{eur(p.price)}</b></p><Add slug={p.slug}/></article>}
export function Grid({filter=false,limit=99}:{filter?:boolean;limit?:number}){
 const [c,setC]=useState("Sve");
 return <>{filter&&<div className="mb-8 flex flex-wrap gap-2">{["Sve","Med","Pelud","Propolis","Melemi","Vosak i svijeće"].map(x=><button key={x} aria-pressed={c===x} onClick={()=>setC(x)} className="rounded-full border px-4 py-2 aria-pressed:bg-ugljen aria-pressed:text-krem">{x}</button>)}</div>}
 <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{products.filter(p=>c==="Sve"||p.cat===c).slice(0,limit).map(p=><Card key={p.slug} p={p}/>)}</div></>
}
