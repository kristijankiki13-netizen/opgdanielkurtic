import {getSettings} from "@/lib/content";
export const metadata={title:"Pravila privatnosti"};
const s:[string,string][]=[
["Voditelj obrade","[PUNI NAZIV OPG-a], OIB [UPISATI OIB], Bukovac Svetojanski 33c, 10450 Jastrebarsko. Kontakt: daniel.kurtic@gmail.com."],
["Koje podatke prikupljamo","Narudžba: ime i prezime, telefon, email, adresa dostave, napomena i naručeni proizvodi. Kontakt: ime, email, telefon i poruka."],
["Svrha i pravna osnova","Podatke o narudžbi obrađujemo radi sklapanja i izvršenja ugovora te zakonskih obveza. Na upite odgovaramo na temelju legitimnog interesa ili radi radnji prije sklapanja ugovora."],
["Koliko ih čuvamo","Upite do 12 mjeseci. Podatke o narudžbama koliko zahtijevaju porezni i računovodstveni propisi."],
["Primatelji","Za rad stranice koristimo pružatelje usluga hostinga (Netlify), slanja emaila (Resend), elektroničke pošte (Google) i po potrebi dostave. Neki mogu obrađivati podatke izvan EU uz propisane zaštitne mjere."],
["Lokalna pohrana i karta","Sadržaj košarice sprema se u vašem pregledniku. Ugrađena Google karta na stranici Kontakt može postaviti Googleove kolačiće."],
["Vaša prava","Možete zatražiti pristup, ispravak, brisanje, ograničenje i prenosivost podataka te uložiti prigovor na obradu. Pritužbu možete podnijeti Agenciji za zaštitu osobnih podataka (AZOP)."]];
export default async function P(){const c=await getSettings();return <article className="wrap max-w-3xl space-y-4 py-12"><h1 className="text-4xl">Pravila privatnosti</h1>{s.map(([t,d])=><section key={t}><h2 className="mb-2 text-2xl">{t}</h2><p>{d.replace("[PUNI NAZIV OPG-a]",c.name).replace("[UPISATI OIB]",c.oib||"[UPISATI OIB]").replaceAll("Bukovac Svetojanski 33c, 10450 Jastrebarsko",c.address).replaceAll("+385 99 5121 512",c.phone).replaceAll("daniel.kurtic@gmail.com",c.email)}</p></section>)}</article>}
