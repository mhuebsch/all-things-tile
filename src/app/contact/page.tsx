import { pageMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo-schema";
import { ContactForm } from "@/components/contact-form";
import { contactConfig } from "@/lib/contact-config";
import { turnstileConfigured } from "@/lib/turnstile";
export const metadata = pageMetadata("Contact - All Things Tile", "/contact/", "Contact All Things Tile in Duluth, Minnesota. Call 218.591.2200 or send David a message about your tile project.");
export default function Contact() {
  return <main id="main-content" className="site-width contact-main"><h1>CONTACT</h1>
    <SeoSchema title="Contact - All Things Tile" path="/contact/" name="Contact" />
    <p>Call All Things Tile at <a href="tel:+12185912200">218.591.2200</a> or send a message using the form below.</p>
    <p>Provide a little contact information about yourself, and an overview of the project you have in mind and All Things Tile will get back to you soon.</p>
    <ContactForm emailEnabled={Boolean(contactConfig())} siteKey={turnstileConfigured() ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} />
  </main>;
}
