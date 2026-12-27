// Proizvodi i cijene: ovdje ih mijenjate. Cijene su primjer!
export type Product={slug:string;name:string;cat:string;price:number;unit:string;short:string;use?:string;body?:any;image?:string;full?:string;isPhoto?:boolean;inStock?:boolean;featured?:boolean};
export const products:Product[]=[
{slug:"med",name:"Med",cat:"Med",price:12,unit:"900 g",short:"Med iz netaknute prirode Bukovca Svetojanskog.",use:"Uz doručak, u čaju (mlakom) ili na kruhu. Nije za djecu mlađu od 1 godine."},
{slug:"pelud",name:"Pelud",cat:"Pelud",price:9,unit:"250 g",short:"Cvjetni prah koji pčele skupljaju na paši.",use:"Umiješajte u jogurt ili kašu. Oprez kod alergije na pelud."},
{slug:"propolis",name:"Propolis",cat:"Propolis",price:7,unit:"30 ml",short:"Kapi od propolisa iz naših košnica.",use:"Prema uputi na bočici. Oprez kod alergije na pčelinje proizvode."},
{slug:"melem",name:"Melem od pčelinjeg voska",cat:"Melemi",price:8,unit:"50 ml",short:"Melem za njegu suhe kože.",use:"Nanesite tanak sloj na suhu kožu."},
{slug:"svijeca",name:"Ukrasna svijeća od voska",cat:"Vosak i svijeće",price:6,unit:"1 kom",short:"Ručno oblikovana svijeća od pčelinjeg voska.",use:"Ne ostavljajte zapaljenu svijeću bez nadzora."}];
products.forEach(p=>p.image=`/img/${p.slug}.svg`);
export const eur=(n:number)=>new Intl.NumberFormat("hr-HR",{style:"currency",currency:"EUR"}).format(n);
