import { getFeed } from "@/lib/feed";
import { contactConfig } from "@/lib/contact-config";
import { turnstileConfigured } from "@/lib/turnstile";
export async function GET() {
  const feed = await getFeed();
  return Response.json({ status: feed.storage === "facebook" ? "ok" : "degraded", feedStorage: feed.storage, posts: feed.posts.length, facebookConnected: feed.storage === "facebook", emailDeliveryConfigured: Boolean(contactConfig()), humanVerificationConfigured: turnstileConfigured(), preview: true }, { headers: { "Cache-Control": "no-store" } });
}
