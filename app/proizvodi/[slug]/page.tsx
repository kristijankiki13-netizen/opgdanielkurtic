import {notFound} from "next/navigation";
import {eur} from "@/lib/data";
import {getProducts,getSettings} from "@/lib/content";
import {Body,ProductImg,PdfLink} from "@/components/content";
import {Buy} from "@/components/shop";
type P={params:Promise<{slug:string}>};
const find=async(p:P)=>{const {slug}=await p.params;return (await getProducts()).find(x=>x.slug===slug)};
export async function generateMetadata(props:P){const p=await find(props);return p?{title:p.name,description:p.short}:{}}
export default async function Page(props:P){const p=await find(props);if(!p)notFound();const s=await getSettings();
return <div className="wrap grid gap-10 py-12 md:grid-cols-2 md:items-start"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Product",name:p.name,description:p.short,offers:{"@type":"Offer",price:p.price,priceCurrency:"EUR"}})}}/>
<ProductImg p={p} full/>
<div className="space-y-5"><h1 className="text-4xl">{p.name}</h1><p>{p.short}</p>{p.body&&<Body value={p.body}/>}<p className="text-2xl">{eur(p.price)} / {p.unit}</p><Buy slug={p.slug}/><h2 className="text-xl">Podrijetlo</h2><p>Naši pčelinjaci u Bukovcu Svetojanskom, podalje od grada.</p>{p.use&&<><h2 className="text-xl">Način korištenja</h2><p>{p.use}</p></>}{p.cat==="Med"&&<PdfLink url={s.honeyAnalysisPdf}/>}</div></div>}
