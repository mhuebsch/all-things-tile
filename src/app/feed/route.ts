import legacy from "@/data/legacy-content.json";
import { siteUrl } from "@/lib/seo";

function xml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[character]!);
}

export function GET() {
  const permalink = `${siteUrl}${legacy.post.path}`;
  const content = legacy.post.blocks.map(block => `<${block.tag}>${xml(block.text)}</${block.tag}>`).join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>All Things Tile</title>
<atom:link href="${siteUrl}/feed/" rel="self" type="application/rss+xml" />
<link>${siteUrl}/</link>
<description>Professional Custom Tiling Contractor</description>
<language>en-US</language>
<item>
<title>${xml(legacy.post.title)}</title>
<link>${permalink}</link>
<pubDate>Wed, 28 Jun 2017 00:39:23 +0000</pubDate>
<guid isPermaLink="true">${permalink}</guid>
<description>${xml(legacy.post.blocks[0].text)}</description>
<content:encoded>${xml(content)}</content:encoded>
</item>
</channel>
</rss>`;
  // The old feed had an empty GUID. Use its stable existing permalink instead.
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
