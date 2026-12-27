import {notFound} from "next/navigation";
import {getPosts} from "@/lib/content";
import {Body,Pic,meta} from "@/components/content";
type P={params:Promise<{slug:string}>};
const find=async(p:P)=>{const {slug}=await p.params;return (await getPosts()).find(x=>x.slug===slug)};
export async function generateMetadata(props:P){const p=await find(props);if(!p)return {};const title=p.seoTitle||p.title,description=p.seoDescription||p.excerpt;
return {title,description,alternates:{canonical:`/blog/${p.slug}`},openGraph:{title,description,type:"article",locale:"hr_HR",publishedTime:p.date,images:p.image?[p.image]:undefined}}}
export default async function Page(props:P){const p=await find(props);if(!p)notFound();return <article className="wrap max-w-3xl py-12"><h1 className="text-4xl">{p.title}</h1><p className="my-4 text-sm">{meta(p)}</p><Pic src={p.image} alt={p.title} className="mb-8 aspect-video w-full rounded-lg"/><Body value={p.body}/><aside className="comb mt-10 rounded-2xl p-6"><h2 className="mb-4 text-2xl">Kušajte plodove naših košnica</h2><div className="flex flex-wrap gap-3"><a className="btn" href="/proizvodi">Pogledaj proizvode</a><a className="btn2" href="/kontakt">Javite nam se</a></div></aside></article>}
