export type Post={slug:string;title:string;date:string;excerpt:string;body:any;image?:string;author?:string;seoTitle?:string;seoDescription?:string};
// Tekst: "## " na početku retka označava podnaslov.
// "## " i "### " su podnaslovi, "- a | b" je popis.
export const fallbackPosts:Post[]=[
 {
  "slug": "godina-u-pcelinjaku",
  "date": "2026-12-20",
  "title": "Godina u pčelinjaku: od proljetne cvatnje do zimskog klupka",
  "excerpt": "Kako pčele i pčelar prolaze kroz godinu u Bukovcu Svetojanskom.",
  "author": "Daniel Kurtić",
  "image": "/img/godina-u-pcelinjaku.svg",
  "body": "Život u pčelinjaku prati prirodu. Ni dvije godine nisu iste, jer o vremenu i cvatnji ovisi koliko će pčele skupiti i koliko će im pomoći trebati.\n## Proljeće: buđenje i cvatnja\nS toplijim danima pčele sve češće izlijeću. Prvi pelud hrani mlado leglo, a zajednica brzo raste. U vrijeme intenzivnog uzgoja u košnici živi od 20.000 do 30.000 pčela.\n### Tko je tko u košnici\n- Matica polaže jajašca | Radilice njeguju leglo, grade saće i skupljaju hranu | Trutovi služe razmnožavanju\n## Ljeto: vrućine i slabija paša\nPčele pašu traže u radijusu od oko 2,5 km. Kada nastupe vrućine, cvjetova je manje i nektara ponestaje.\n### Na što tada pazimo\n- Zalihe hrane u košnici | Dostupnost vode | Snagu i zdravlje zajednice\n## Kraj ljeta: priprema za zimu\nOno što se sada propusti teško je nadoknaditi. Zajednica mora biti dovoljno snažna i imati dovoljno hrane da dočeka proljeće.\n## Zima: klupko\nKad zahladi, pčele se stisnu u klupko i griju jedna drugu. To zovemo zimskim mirovanjem, iako one zapravo ne spavaju. Košnice tada ne otvaramo bez potrebe.\n## Zaključak\nSvaka tegla meda iza sebe ima cijelu godinu rada, i pčelinjeg i našeg."
 },
 {
  "slug": "zasto-su-pcele-kljucne",
  "date": "2026-12-13",
  "title": "Zašto su pčele ključne za naš ekosustav i kako im možemo pomoći",
  "excerpt": "Zagađenje i sve slabija paša pogađaju pčele. Pomoći može svatko.",
  "author": "Daniel Kurtić",
  "image": "/img/zasto-su-pcele-kljucne.svg",
  "body": "Pčele ne daju samo med. Dok idu od cvijeta do cvijeta, prenose pelud i tako omogućuju mnogim biljkama da donesu plod i sjeme.\n## Zašto je oprašivanje važno\nVoće, dio povrća i brojne livadne biljke ovise o kukcima oprašivačima. Gdje je njih manje, siromašnija je i priroda koja hrani ptice i druge životinje.\n## Što ugrožava pčele\n- Pesticidi | Zagađenje | Nestanak cvjetnih livada i živica | Vremenske krajnosti\n### Paša određuje med\nKvaliteta meda ovisi o području na kojem pčele pasu. Zato su naše košnice, njih više od 100, u prirodi Bukovca Svetojanskog, dalje od grada.\n## Kako možete pomoći\n### U vrtu i na balkonu\n- Posadite lavandu, kadulju ili faceliju | Ne prskajte biljke dok cvatu | Kosite rjeđe i ostavite dio travnjaka da procvjeta\n### U zajednici\nKupujte od lokalnih pčelara. Ako vidite roj, nemojte ga tjerati ni prskati, nego pozovite pčelara.\n## Zaključak\nBriga za pčele počinje malim odlukama. Jedan cvjetni kutak već je pomoć."
 },
 {
  "slug": "med-pelud-ili-propolis",
  "date": "2026-12-06",
  "title": "Med, pelud ili propolis: kako odabrati pravi pčelinji proizvod za svaki dan?",
  "excerpt": "Tri proizvoda iz iste košnice, a svaki ima svoju namjenu.",
  "author": "Daniel Kurtić",
  "image": "/img/med-pelud-ili-propolis.svg",
  "body": "Sva tri dolaze iz košnice, ali razlikuju se po okusu, sastavu i načinu korištenja.\n## Med\nPčele ga stvaraju od nektara ili medne rose. To je zaslađivač punog okusa.\n### Kako ga koristiti\n- Na kruhu ili palačinkama | U jogurtu | U mlakom čaju\nKristalizacija je prirodna pojava. Med možete blago ugrijati u toploj vodenoj kupelji, bez kuhanja. Sadrži puno šećera, pa ga jedite umjereno. Ne daje se djeci mlađoj od godinu dana.\n## Pelud\nPelud pčele skupljaju u šarene grudice. Sadrži bjelančevine i druge hranjive tvari.\n### Kako ga koristiti\nPočnite s vrlo malom količinom, umiješanom u kašu ili jogurt, i pratite kako reagirate. Čuvajte ga prema uputi na pakiranju.\n## Propolis\nPropolisom pčele zatvaraju pukotine i štite košnicu. Obično se koristi u kapima, prema uputi na bočici.\n## Kako odabrati\n- Za okus i kuhinju: med | Za dodatak obroku: pelud | Za kapi: propolis\n## Prije korištenja\nPčelinji proizvodi mogu izazvati jaku alergijsku reakciju. Ako ste alergični, trudni, dojite ili uzimate terapiju, pitajte liječnika ili ljekarnika. Ovi proizvodi nisu zamjena za lijekove."
 }
];
