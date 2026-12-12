import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import { homeTitle, homeDescription, indexingEnabled } from "@/lib/seo";
export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  robots: { index: indexingEnabled, follow: indexingEnabled, googleBot: { index: indexingEnabled, follow: indexingEnabled, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }, icons: { icon: "/favicon.png" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader />{children}<SiteFooter />{!indexingEnabled && <div className="preview-ribbon">Development preview · Existing website unchanged</div>}</body></html>;
}
