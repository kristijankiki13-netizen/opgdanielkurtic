"use client";
import {NextStudio} from "next-sanity/studio";
import config from "@/sanity.config";
export default function Studio(){return process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?<NextStudio config={config}/>:<p className="p-10">Sanity još nije povezan. Postavite NEXT_PUBLIC_SANITY_PROJECT_ID i ponovno objavite stranicu.</p>}
