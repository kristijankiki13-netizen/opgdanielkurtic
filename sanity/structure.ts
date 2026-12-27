import type {StructureResolver} from "sanity/structure";
export const singletons=["homePage","aboutPage","siteSettings"];
export const structure:StructureResolver=S=>S.list().title("Sadržaj").items([
 ...[["homePage","Početna stranica"],["aboutPage","O nama"],["siteSettings","Postavke stranice"]].map(([id,t])=>S.listItem().id(id).title(t).child(S.document().schemaType(id).documentId(id).title(t))),
 S.divider(),
 ...[["product","Proizvodi"],["category","Kategorije"],["post","Blog članci"]].map(([id,t])=>S.documentTypeListItem(id).title(t))]);
