import { pageMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo-schema";
export const metadata = pageMetadata("About - All Things Tile", "/about/", "Learn about David Bond and All Things Tile, providing custom tile installations and remodeling in Duluth, Minnesota.");
export default function About() {
  return <main id="main-content" className="site-width contact-main">
    <SeoSchema title="About - All Things Tile" path="/about/" name="About" />
    <h1>ABOUT</h1>
    <p>With over 15 years experience in remodeling and custom tile installations, David enjoys the creative process of bringing design ideas into fruition. He has an unmatched work ethic and reputation for honest and timely service. You can trust he will not only respect your home, but David will work tirelessly to bring your project to life.</p>
  </main>;
}
