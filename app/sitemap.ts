import {getProducts,getPosts} from "@/lib/content";
export const dynamic="force-dynamic";
export default async function s(){const b=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";const [p,n]=await Promise.all([getProducts(),getPosts()]);
return ["","/proizvodi","/blog","/o-nama","/kontakt","/uvjeti-kupnje","/pravila-privatnosti",...p.map(x=>`/proizvodi/${x.slug}`),...n.map(x=>`/blog/${x.slug}`)].map(u=>({url:b+u}))}
