import {defineType,defineField} from "sanity";
const f=(name:string,title:string,type:string,extra:object={})=>defineField({name,title,type,...extra} as any);
const req={validation:(r:any)=>r.required()};
const slug=(source:string)=>f("slug","Adresa (slug)","slug",{options:{source},...req});
const image=(name:string)=>f(name,"Slika","image",{options:{hotspot:true}});
const rich=(name:string,title:string)=>f(name,title,"array",{of:[{type:"block"}]});
const str=(n:string,t:string)=>f(n,t,"string"),txt=(n:string,t:string)=>f(n,t,"text");
const list=(name:string,title:string,fields:any[])=>f(name,title,"array",{of:[{type:"object",fields}]});
const pairs=(n:string,t:string)=>list(n,t,[str("title","Naslov / broj"),txt("text","Tekst")]);
const single=(name:string,title:string,fields:any[])=>defineType({name,title,type:"document",fields,preview:{prepare:()=>({title})}});
export const schemaTypes=[
single("homePage","Početna stranica",[str("title","Naslov"),txt("subtitle","Podnaslov"),str("cta1","Glavni gumb"),str("cta2","Drugi gumb"),image("heroImage"),f("stats","Brojke","array",{of:[{type:"string"}]}),pairs("pillars","Zašto mi"),str("featuredTitle","Naslov proizvoda"),str("reviewsTitle","Naslov recenzija"),str("blogTitle","Naslov bloga"),str("ctaTitle","Završni naslov"),str("ctaButton","Završni gumb"),f("googleUrl","Google poveznica (samo za stvarne recenzije)","url")]),
single("aboutPage","O nama",[str("title","Naslov"),txt("intro","Uvod"),str("storyTitle","Naslov priče"),txt("story","Priča (prazan redak = novi odlomak)"),image("image"),str("stepsTitle","Naslov koraka"),pairs("steps","Koraci"),pairs("numbers","Brojke"),str("galleryTitle","Naslov galerije"),f("gallery","Galerija","array",{of:[{type:"image"}]})]),
single("siteSettings","Postavke stranice",[str("name","Naziv OPG-a"),str("address","Adresa"),str("phone","Telefon"),str("email","Email"),str("oib","OIB"),str("hours","Radno vrijeme"),f("honeyAnalysisPdf","Laboratorijska analiza meda (PDF)","file",{options:{accept:".pdf"}}),txt("footerText","Tekst u footeru"),list("socials","Društvene mreže",[str("title","Naziv"),f("url","Poveznica","url")]),list("reviews","Recenzije",[str("name","Ime"),f("stars","Zvjezdice","number",{validation:(r:any)=>r.required().min(1).max(5).integer()}),txt("text","Tekst")])]),
defineType({name:"category",title:"Kategorija",type:"document",fields:[f("title","Naziv","string",req),slug("title")]}),
defineType({name:"product",title:"Proizvod",type:"document",fields:[f("name","Naziv","string",req),slug("name"),f("category","Kategorija","reference",{to:[{type:"category"}],...req}),f("price","Cijena (EUR)","number",{validation:(r:any)=>r.required().positive()}),f("unit","Jedinica (npr. 900 g)","string",req),image("image"),f("shortDescription","Kratki opis","text"),rich("description","Puni opis"),f("use","Način korištenja","text"),f("inStock","Dostupno","boolean",{initialValue:true}),f("featured","Istaknuto","boolean")]}),
defineType({name:"post",title:"Članak",type:"document",fields:[f("title","Naslov","string",req),slug("title"),f("publishedAt","Datum objave","datetime",{initialValue:()=>new Date().toISOString(),...req}),image("mainImage"),f("author","Autor","string",{initialValue:"Daniel Kurtić"}),f("excerpt","Sažetak","text",req),rich("body","Sadržaj"),f("seoTitle","SEO naslov","string"),f("seoDescription","SEO opis","text")]})];
