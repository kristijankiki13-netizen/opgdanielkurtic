import {products} from "@/lib/data";
export default function s(){const b=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";return ["","/proizvodi","/o-nama","/kontakt",...products.map(p=>`/proizvodi/${p.slug}`)].map(u=>({url:b+u}))}
