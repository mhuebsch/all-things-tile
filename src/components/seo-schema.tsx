import { pageSchema } from "@/lib/seo";
export function SeoSchema({ title, path, name, description }: { title: string; path: string; name: string; description?: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema(title, path, name, description)).replace(/</g, "\\u003c") }} />;
}
