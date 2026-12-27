import Link from "next/link";
import {Flower2,Droplets,PackageOpen,Truck} from "lucide-react";
import {PdfLink} from "@/components/content";
import {getAbout,getSettings} from "@/lib/content";
import {Trail} from "@/components/bee";
export const metadata={title:"O nama"};
const Img=({n,a}:{n:string;a:string})=><img data-reveal src={n} alt={a} className={`aspect-[4/3] w-full rounded-2xl object-cover`}/>;
export default async function P(){const a=await getAbout(),s=await getSettings(),icons=[Flower2,Droplets,PackageOpen,Truck];return <>
<header className="comb py-16"><div className="wrap rise"><h1 className="text-5xl">{a.title}</h1><p className="mt-4 max-w-xl text-lg">{a.intro}</p></div></header>
<section className="wrap grid items-center gap-10 py-16 md:grid-cols-2"><div className="space-y-4"><h2 className="text-3xl">{a.storyTitle}</h2>{a.story.split(/\n\s*\n/).map((p,i)=><p key={i}>{p}</p>)}<PdfLink url={s.honeyAnalysisPdf}/></div><Img n={a.image} a={a.storyTitle}/></section>
<section className="comb py-16"><div className="wrap"><h2 className="mb-8 text-3xl">{a.stepsTitle}</h2><ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{a.steps.map((x,i)=>{const I=icons[i%4];return <li data-reveal key={i} className="rounded-2xl bg-white p-6"><I className="mb-3 text-med" size={36}/><h3 className="text-xl">{i+1}. {x.title}</h3><p className="mt-2">{x.text}</p></li>})}</ol></div></section>
<dl className="wrap grid gap-6 py-16 text-center sm:grid-cols-3">{a.numbers.map(n=><div data-reveal key={n.title}><dt className="font-serif text-5xl text-med">{n.title}</dt><dd>{n.text}</dd></div>)}</dl>
<section className="wrap"><h2 className="mb-8 text-3xl">{a.galleryTitle}</h2><div className="grid gap-4 sm:grid-cols-2">{a.gallery.map((g,i)=><Img key={g} n={g} a={`${a.galleryTitle}, slika ${i+1}`}/>)}</div><Trail/><p className="text-center"><Link href="/kontakt" className="btn">Kontaktirajte nas</Link></p></section></>}
