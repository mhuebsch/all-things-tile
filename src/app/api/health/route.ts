import { getFeed } from "@/lib/feed";
import { contactConfig } from "@/lib/contact-config";
import { turnstileConfigured } from "@/lib/turnstile";
import { indexingEnabled } from "@/lib/seo";
export async function GET() {
  const feed = await getFeed();
  return Response.json({ status: feed.storage === "facebook" ? "ok" : "degraded", feedStorage: feed.storage, posts: feed.posts.length, facebookConnected: feed.storage === "facebook", emailDeliveryConfigured: Boolean(contactConfig()), humanVerificationConfigured: turnstileConfigured(), preview: !indexingEnabled }, { headers: { "Cache-Control": "no-store" } });
}
