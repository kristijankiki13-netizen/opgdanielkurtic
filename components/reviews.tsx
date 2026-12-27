const Stars=({n}:{n:number})=><span aria-label={`${n} od 5 zvjezdica`} className="text-xl text-amber-500">{"★".repeat(n)}</span>;
const G=()=><span aria-hidden className="font-sans text-2xl font-bold text-blue-600">G</span>;
export function Reviews({title,reviews,googleUrl}:{title:string;reviews:{name:string;stars:number;text:string}[];googleUrl:string}){if(!reviews.length)return null;
const avg=reviews.reduce((s,r)=>s+r.stars,0)/reviews.length;
return <section className="wrap py-20"><h2 className="text-3xl">{title}</h2>
{googleUrl&&<p className="mt-3 flex items-center gap-3"><G/>Google<b>{avg.toFixed(1)} / 5.0</b><Stars n={Math.round(avg)}/></p>}
<div className="my-8 grid gap-6 md:grid-cols-3">{reviews.map(r=><figure data-reveal key={r.name} className="rounded-2xl border border-med/30 bg-white p-6"><figcaption className="flex items-center gap-3"><span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-maslina text-krem">{r.name[0]}</span><b className="mr-auto">{r.name}</b>{googleUrl&&<G/>}</figcaption><div className="my-2"><Stars n={r.stars}/></div><blockquote>{r.text}</blockquote></figure>)}</div>
{googleUrl&&<a className="btn2" href={googleUrl} target="_blank" rel="noopener noreferrer">Pogledajte sve recenzije na Googleu</a>}</section>}
