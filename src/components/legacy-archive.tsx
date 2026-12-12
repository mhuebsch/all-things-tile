import Link from "next/link";
import legacy from "@/data/legacy-content.json";
export function LegacyArchive({ title }: { title: string }) {
  return <main id="main-content" className="site-width contact-main"><h1>{title}</h1>
    <article><h2><Link href={legacy.post.path}>{legacy.post.title}</Link></h2><p>{legacy.post.blocks[0].text}</p></article>
  </main>;
}
