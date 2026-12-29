import type { Metadata } from "next";

export const siteUrl = "https://www.allthingstile.net";
// Launch requires an explicit switch AND a production deployment. Previews stay noindex.
export const indexingEnabled = process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXING_ENABLED === "true";
export const homeTitle = "All Things Tile | Duluth, MN Area Custom Tile Installations";
export const homeDescription = "Over 15 years experience in remodeling and custom tile installations in bathrooms, kitchens, break rooms, flooring, and more. All Things Tile does it all.";

export function pageMetadata(title: string, path: string, description?: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title, description: description ?? null,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "All Things Tile", locale: "en_US", type: "website", images: [{ url: `${siteUrl}/wp-content/uploads/2017/07/Shower-tile.jpg`, width: 960, height: 720 }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function pageSchema(title: string, path: string, name: string, description?: string) {
  const url = `${siteUrl}${path}`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "HomeAndConstructionBusiness", "@id": `${siteUrl}/#business`, name: "All Things Tile", url: `${siteUrl}/`, telephone: "+1-218-591-2200", email: "david@allthingstile.net", areaServed: { "@type": "City", name: "Duluth, Minnesota" }, sameAs: ["https://www.facebook.com/allthingstile/"] },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "All Things Tile", description: "Professional Custom Tiling Contractor", publisher: { "@id": `${siteUrl}/#business` }, inLanguage: "en-US" },
    { "@type": path === "/contact/" ? "ContactPage" : path === "/about/" ? "AboutPage" : "WebPage", "@id": url, url, name: title, description, isPartOf: { "@id": `${siteUrl}/#website` }, inLanguage: "en-US", breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      ...(path === "/" ? [] : [{ "@type": "ListItem", position: 2, name, item: url }]),
    ] },
  ] };
}

// WordPress date archives were excluded from search, but their links remain useful.
export function dateArchiveMetadata(title: string, path: string): Metadata {
  return {
    ...pageMetadata(title, path),
    robots: {
      index: false, follow: indexingEnabled,
      googleBot: { index: false, follow: indexingEnabled },
    },
  };
}
