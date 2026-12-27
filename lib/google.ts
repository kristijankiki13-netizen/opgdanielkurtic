// Google ne dopušta spremanje recenzija, zato se dohvaćaju pri svakom prikazu.
export type Google={rating:number;userRatingCount:number;googleMapsUri:string;reviews:{name:string;rating:number;relativePublishTimeDescription?:string;text?:{text:string};originalText?:{text:string};authorAttribution:{displayName:string;uri?:string}}[]};
export async function getGoogle():Promise<Google|null>{
 const key=process.env.GOOGLE_PLACES_API_KEY,id=process.env.GOOGLE_PLACE_ID;
 if(!key||!id)return null;
 try{const r=await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=hr`,{cache:"no-store",signal:AbortSignal.timeout(4000),headers:{"X-Goog-Api-Key":key,"X-Goog-FieldMask":"rating,userRatingCount,googleMapsUri,reviews"}});
  if(!r.ok){console.error("Google recenzije:",r.status,await r.text());return null}
  const d=await r.json();return d.reviews?.length?d:null}
 catch(e){console.error(e);return null}
}
