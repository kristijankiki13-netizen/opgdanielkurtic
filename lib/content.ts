import {createClient} from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import {products,Product} from "./data";
import {fallbackPosts,Post} from "./posts";
import * as d from "./defaults";
const projectId=process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const urlFor=(src:any)=>imageUrlBuilder({projectId:projectId!,dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||"production"}).image(src);
async function query<T>(q:string,fallback:T[]):Promise<T[]>{
 if(!projectId)return fallback;
 try{const c=createClient({projectId,dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||"production",apiVersion:"2026-01-01",useCdn:false});
  const r=await c.fetch<T[]>(q,{},{cache:"no-store"});return r.length?r:fallback}
 catch(e){console.error(e);return fallback}
}
export const getProducts=async()=>(await query<Product>(`*[_type=="product"&&defined(slug.current)&&defined(price)]|order(featured desc,name asc){"slug":slug.current,name,"cat":category->title,use,price,"unit":unit,"short":shortDescription,"body":description,"photo":image,inStock,featured}`,products)).map((p:Product&{photo?:any})=>{const {photo,...x}=p,has=!!photo?.asset;return {...x,isPhoto:has,
 image:has?urlFor(photo).width(800).height(800).fit("crop").auto("format").url():products.find(y=>y.slug===x.slug)?.image,
 full:has?urlFor(photo).width(1100).fit("max").auto("format").url():undefined}});
export const getPosts=async()=>(await query<Post>(`*[_type=="post"&&defined(slug.current)&&publishedAt<=now()]|order(publishedAt desc){"slug":slug.current,title,"date":publishedAt,author,excerpt,body,"image":mainImage.asset->url,seoTitle,seoDescription}`,fallbackPosts)).map(p=>({...p,image:p.image||fallbackPosts.find(x=>x.slug===p.slug)?.image}));

// Prazno polje u Sanityju zamjenjuje se zadanim sadržajem.
async function single<T extends object>(id:string,fallback:T,extra=""):Promise<T>{
 const [doc]=await query<Record<string,any>>(`*[_id=="${id}"]{...${extra}}`,[]);
 return {...fallback,...Object.fromEntries(Object.entries(doc||{}).filter(([,v])=>v!=null&&v!==""&&!(Array.isArray(v)&&!v.length)))};
}
export const getHome=()=>single("homePage",d.home,`,"heroImage":heroImage.asset->url`);
export const getAbout=()=>single("aboutPage",d.about,`,"image":image.asset->url,"gallery":gallery[].asset->url`);
export async function getSettings(){const s=await single("siteSettings",d.settings,`,"honeyAnalysisPdf":honeyAnalysisPdf.asset->url`);
 const [doc]=await query<{reviews?:typeof d.settings.reviews}>(`*[_id=="siteSettings"]{reviews}`,[]);
 return {...s,reviews:doc?doc.reviews||[]:s.reviews,tel:"tel:"+s.phone.replace(/[^+\d]/g,"")}}
