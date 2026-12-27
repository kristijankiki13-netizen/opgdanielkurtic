import {getSettings} from "@/lib/content";
import {ContactForm} from "@/components/forms";
export const metadata={title:"Kontakt"};
export default async function P(){const s=await getSettings();return <div className="wrap py-12"><h1 className="mb-8 text-4xl">Kontakt</h1><div className="grid gap-10 md:grid-cols-2"><ContactForm/><div className="space-y-3"><p>{s.address}</p><p><a href={s.tel}>{s.phone}</a></p><p><a href={`mailto:${s.email}`}>{s.email}</a></p><p>{s.hours}</p><iframe title="Karta" loading="lazy" className="h-80 w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`}/></div></div></div>}
