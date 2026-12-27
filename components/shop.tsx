"use client";
import {createContext,useContext,useEffect,useState} from "react";
import Link from "next/link";
import {ShoppingBag,X} from "lucide-react";
import {usePathname} from "next/navigation";
import {Effects} from "./fx";
import {Menu} from "lucide-react";
import {ProductImg} from "./content";
import {eur,Product} from "@/lib/data";
type Items=Record<string,number>;
const Ctx=createContext<any>(null);
export const useCart=()=>useContext(Ctx);
export function Shell({children,products,settings:st}:{children:React.ReactNode;products:Product[];settings:{name:string;address:string;phone:string;tel:string;email:string;oib:string;hours:string;footerText:string;socials:{title:string;url:string}[]}}){
 const path=usePathname(),[menu,setMenu]=useState(false);
 useEffect(()=>setMenu(false),[path]);
 const [items,setItems]=useState<Items>({}),[ready,setReady]=useState(false),[open,setOpen]=useState(false);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("kosarica")||"{}"))}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem("kosarica",JSON.stringify(items))}catch{}},[items,ready]);
 const set=(s:string,q:number)=>setItems(o=>{const n={...o};q>0?n[s]=Math.min(q,99):delete n[s];return n});
 const lines=products.filter(p=>items[p.slug]&&p.inStock!==false).map(p=>({...p,qty:items[p.slug]}));
 const total=lines.reduce((s,l)=>s+l.qty*l.price,0),count=lines.reduce((s,l)=>s+l.qty,0);
 const add=(s:string,q=1)=>{set(s,(items[s]||0)+q);setOpen(true)};
 if(path.startsWith("/studio"))return <>{children}</>;
 return <Ctx.Provider value={{products,lines,total,add,clear:()=>setItems({})}}>
  <header className="sticky top-0 z-10 border-b border-med/30 bg-krem/85 backdrop-blur"><div className="wrap flex items-center gap-4 py-3">
   <Link href="/" className="mr-auto font-serif text-xl font-semibold">{st.name}</Link>
   <nav className={`${menu?"flex":"hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b bg-krem p-4 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>{[["/","Početna"],["/proizvodi","Proizvodi"],["/blog","Blog"],["/o-nama","O nama"],["/kontakt","Kontakt"]].map(([h,t])=>{const on=h==="/"?path===h:path.startsWith(h);return <Link key={h} href={h} aria-current={on?"page":undefined} onClick={()=>setMenu(false)} className={`rounded-full px-4 py-2 transition ${on?"bg-med font-semibold":"hover:bg-med/20"}`}>{t}</Link>})}</nav>
   <button onClick={()=>setOpen(true)} aria-label={`Košarica, ${count} artikala`} className="flex gap-1"><ShoppingBag/>{count}</button>
   <button className="md:hidden" aria-label="Izbornik" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </div></header><Effects/>
  <main>{children}</main>
  <footer className="mt-20 bg-maslina py-10 text-krem"><div className="wrap grid gap-8 md:grid-cols-2"><div className="space-y-1"><p className="font-serif text-xl">{st.name}</p><p>{st.footerText}</p><p>{st.address}</p><p><a href={st.tel}>{st.phone}</a></p><p><a href={`mailto:${st.email}`}>{st.email}</a></p><p>{st.hours}</p>{st.oib&&<p>OIB: {st.oib}</p>}<p className="flex gap-4">{st.socials.map(l=><a key={l.url} href={l.url} className="underline">{l.title}</a>)}</p></div><nav aria-label="Podnožje" className="grid grid-cols-2 gap-2">{[["/","Početna"],["/proizvodi","Proizvodi"],["/blog","Blog"],["/o-nama","O nama"],["/kontakt","Kontakt"],["/uvjeti-kupnje","Uvjeti kupnje"],["/pravila-privatnosti","Pravila privatnosti"]].map(([h,t])=><Link key={h} href={h} className="hover:underline">{t}</Link>)}</nav></div></footer>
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
export function Add({slug,qty=1}:{slug:string;qty?:number}){const {add,products}=useCart();const out=products.find((p:Product)=>p.slug===slug)?.inStock===false;return <button className="btn" disabled={out} onClick={()=>add(slug,qty)}>{out?"Nije dostupno":"Dodaj u košaricu"}</button>}
export function Buy({slug}:{slug:string}){const [q,setQ]=useState(1);return <div className="flex gap-3"><input aria-label="Količina" type="number" min={1} max={99} value={q} onChange={e=>setQ(Math.max(1,Math.floor(+e.target.value)||1))} className="input !mt-0 !w-20"/><Add slug={slug} qty={q}/></div>}
function Card({p}:{p:Product}){return <article data-reveal className="flex flex-col items-start gap-2 rounded-2xl bg-white p-3 shadow-sm hover:-translate-y-1 hover:shadow-xl"><Link href={`/proizvodi/${p.slug}`} className="w-full"><ProductImg p={p}/><h3 className="mt-3 text-xl">{p.name}</h3></Link><p className="text-sm">{p.short}</p><p className="mt-auto">{p.unit}, <b>{eur(p.price)}</b></p><Add slug={p.slug}/></article>}
export function Grid({filter=false,limit=99,featured=false}:{filter?:boolean;limit?:number;featured?:boolean}){
 const [c,setC]=useState("Sve");const {products}:{products:Product[]}=useCart();
 return <>{filter&&<div className="mb-8 flex flex-wrap gap-2">{["Sve",...new Set(products.map(p=>p.cat).filter(Boolean))].map(x=><button key={x} aria-pressed={c===x} onClick={()=>setC(x)} className="rounded-full border px-4 py-2 aria-pressed:bg-ugljen aria-pressed:text-krem">{x}</button>)}</div>}
 <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{products.filter(p=>(c==="Sve"||p.cat===c)&&(!featured||p.featured!==false)).slice(0,limit).map(p=><Card key={p.slug} p={p}/>)}</div></>
}
