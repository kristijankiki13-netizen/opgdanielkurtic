import Link from "next/link";
import {getPosts,getHome,getSettings} from "@/lib/content";
import {PostCards} from "@/components/content";
import {getGoogle} from "@/lib/google";
import {GoogleReviews} from "@/components/google-reviews";
import {Reviews} from "@/components/reviews";
import {Trail} from "@/components/bee";
import {Grid} from "@/components/shop";
export default async function P(){const [h,s,all,g]=await Promise.all([getHome(),getSettings(),getPosts(),getGoogle()]);
const ld={"@context":"https://schema.org","@type":"LocalBusiness",name:s.name,telephone:s.phone,email:s.email,address:s.address};
return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
<div className="comb"><section className="wrap rise grid items-center gap-10 py-16 md:grid-cols-[3fr_2fr]"><div><h1 className="text-5xl leading-tight md:text-6xl">{h.title}</h1><p className="my-8 max-w-xl text-lg">{h.subtitle}</p><div className="flex flex-wrap gap-3"><Link className="btn" href="/proizvodi">{h.cta1}</Link><Link className="btn2" href="/o-nama">{h.cta2}</Link></div></div><img src={h.heroImage} alt="Pčelinjak" className="aspect-square w-full rounded-[3rem] object-cover shadow-xl"/></section></div>
<ul className="wrap grid grid-cols-2 gap-4 border-b border-ugljen/15 py-8 font-serif text-xl md:grid-cols-4">{h.stats.map(x=><li key={x}>{x}</li>)}</ul>
<section className="wrap grid gap-8 py-20 md:grid-cols-3">{h.pillars.map(p=><div data-reveal key={p.title}><h2 className="mb-3 text-2xl text-maslina">{p.title}</h2><p>{p.text}</p></div>)}</section>
<section className="wrap"><h2 className="mb-8 text-3xl">{h.featuredTitle}</h2><Grid limit={4} featured/></section>
{g?<GoogleReviews title={h.reviewsTitle} g={g}/>:<Reviews title={h.reviewsTitle} reviews={s.reviews} googleUrl={h.googleUrl}/>}<Trail/>
<section className="wrap pb-20"><h2 className="mb-8 text-3xl">{h.blogTitle}</h2><PostCards posts={all.slice(0,3)}/></section>
<section className="wrap text-center"><h2 className="mx-auto mb-6 max-w-2xl text-3xl">{h.ctaTitle}</h2><Link href="/kontakt" className="btn">{h.ctaButton}</Link><p className="mt-4"><a href={s.tel} className="underline">{s.phone}</a></p></section></>}
