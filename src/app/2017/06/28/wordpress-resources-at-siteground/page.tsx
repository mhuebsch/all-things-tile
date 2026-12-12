import legacy from "@/data/legacy-content.json";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(legacy.post.seoTitle, legacy.post.path);
export default function LegacyPost() {
  return <main id="main-content" className="site-width contact-main"><article><h1>{legacy.post.title}</h1>
    {legacy.post.blocks.map((block, i) => block.tag === "h3" ? <h2 key={i}>{block.text}</h2> : <p key={i}>{block.text}</p>)}
  </article></main>;
}
