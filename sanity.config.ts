"use client";
import {defineConfig} from "sanity";
import {structureTool} from "sanity/structure";
import {structure,singletons} from "./sanity/structure";
import {schemaTypes} from "./sanity/schemaTypes";
export default defineConfig({name:"opg",title:"OPG Daniel Kurtić",basePath:"/studio",projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID||"nije-postavljen",dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||"production",plugins:[structureTool({structure})],document:{newDocumentOptions:p=>p.filter(t=>!singletons.includes(t.templateId)),actions:(a,c)=>singletons.includes(c.schemaType)?a.filter(x=>!["delete","duplicate","unpublish"].includes(x.action||"")):a},schema:{types:schemaTypes}});
