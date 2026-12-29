import type { NextConfig } from "next";
const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
    { source: "/all-things-tile", destination: "/", permanent: true },
    { source: "/Default.html", destination: "/", permanent: true },
    { source: "/post-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    { source: "/attachment-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    { source: "/category-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    { source: "/author-sitemap.xml", destination: "/sitemap.xml", permanent: true },

    {
        "source": "/sitemap_index.xml",
        "destination": "/sitemap.xml",
        "permanent": true
    },
    {
        "source": "/wp-sitemap.xml",
        "destination": "/sitemap.xml",
        "permanent": true
    },
    {
        "source": "/all-things-tile-logo-wt-background",
        "destination": "/wp-content/uploads/2017/08/all-things-tile-logo-wt-background.jpg",
        "permanent": true
    },
    {
        "source": "/all-things-tile/shower-tile",
        "destination": "/wp-content/uploads/2017/07/Shower-tile.jpg",
        "permanent": true
    },
    {
        "source": "/all-things-tile-contractor-logo-web",
        "destination": "/wp-content/uploads/2017/07/all-things-tile-contractor-logo-web.png",
        "permanent": true
    },
    {
        "source": "/all-things-tile-contractor-logo",
        "destination": "/wp-content/uploads/2017/07/all-things-tile-contractor-logo.png",
        "permanent": true
    }
];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      ...(process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXING_ENABLED === "true" ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" }
    ] }];
  }
};
export default config;
