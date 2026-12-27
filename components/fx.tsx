"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {ArrowUp} from "lucide-react";
export function Effects(){
 const path=usePathname(),[up,setUp]=useState(false);
 useEffect(()=>{const f=()=>setUp(scrollY>400);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
 useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("hide");o.unobserve(e.target)}}));
  document.querySelectorAll("[data-reveal]").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("hide");o.observe(el)}});
  return()=>o.disconnect()},[path]);
 return up?<button aria-label="Na vrh" onClick={()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})} className="fixed bottom-5 right-5 z-10 rounded-full bg-med p-3 shadow-lg"><ArrowUp/></button>:null;
}
