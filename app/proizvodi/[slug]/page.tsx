import {notFound} from "next/navigation";
import {products,eur} from "@/lib/data";
import {Buy} from "@/components/shop";
type P={params:Promise<{slug:string}>};
const find=async(p:P)=>{const {slug}=await p.params;return products.find(x=>x.slug===slug)};
export const generateStaticParams=()=>products.map(p=>({slug:p.slug}));
export async function generateMetadata(props:P){const p=await find(props);return p?{title:p.name,description:p.short}:{}}
export default async function Page(props:P){const p=await find(props);if(!p)notFound();
return <div className="wrap grid gap-10 py-12 md:grid-cols-2"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Product",name:p.name,description:p.short,offers:{"@type":"Offer",price:p.price,priceCurrency:"EUR"}})}}/>
<div role="img" aria-label={`Fotografija: ${p.name}`} className="aspect-square rounded-t-full bg-gradient-to-b from-med/60 to-med/10"/>
<div className="space-y-5"><h1 className="text-4xl">{p.name}</h1><p>{p.short}</p><p className="text-2xl">{eur(p.price)} / {p.unit}</p><Buy slug={p.slug}/><h2 className="text-xl">Podrijetlo</h2><p>Naši pčelinjaci u Bukovcu Svetojanskom, podalje od grada.</p><h2 className="text-xl">Način korištenja</h2><p>{p.use}</p></div></div>}
