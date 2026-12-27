import {getPosts} from "@/lib/content";
import {PostCards} from "@/components/content";
export const metadata={title:"Blog",description:"Priče i savjeti iz pčelinjaka OPG Daniel Kurtić."};
export default async function P(){return <div className="wrap py-12"><h1 className="mb-8 text-4xl">Blog</h1><PostCards posts={await getPosts()}/></div>}
