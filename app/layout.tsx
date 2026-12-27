import "./globals.css";
import {Fraunces,Inter} from "next/font/google";
import {getProducts,getSettings} from "@/lib/content";
import {Shell} from "@/components/shop";
const serif=Fraunces({subsets:["latin","latin-ext"],variable:"--serif"});
const sans=Inter({subsets:["latin","latin-ext"],variable:"--sans"});
export const dynamic="force-dynamic";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:{default:"OPG Daniel Kurtić | Med i pčelinji proizvodi, Jastrebarsko",template:"%s | OPG Daniel Kurtić"},description:"Obiteljsko pčelarstvo iz Bukovca Svetojanskog: med, pelud, propolis, melemi i svijeće.",openGraph:{locale:"hr_HR",type:"website"}};
export default async function L({children}:{children:React.ReactNode}){return <html lang="hr" className={`${serif.variable} ${sans.variable}`}><body className="bg-krem font-sans text-ugljen"><Shell products={await getProducts()} settings={await getSettings()}>{children}</Shell></body></html>}
