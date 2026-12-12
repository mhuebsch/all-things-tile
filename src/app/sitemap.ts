import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return indexingEnabled ? ["/", "/about/", "/contact/", "/2017/06/28/wordpress-resources-at-siteground/", "/category/uncategorized/", "/author/mhuebsch/"].map(path => ({ url: `${siteUrl}${path}` })) : [];
}
