# All Things Tile migration review — December 12, 2026

## Status

Preparation only. WordPress, DNS, domain attachment, Search Console, existing email, and current feed subscriptions have not been changed. SEO changes are prepared for the isolated preview branch; production indexing remains disabled. No ranking or lead-volume guarantee is possible.

## Public baseline inspected

Read the live homepage HTML, robots.txt, Yoast sitemap index and all five child sitemaps, plus public WordPress page and media records. Saved evidence is in the workspace's audit directory outside this repository. Some direct legacy pages returned HTTP 403 to the audit client; this does not establish that Googlebot or human visitors receive the same response.

- Preferred hostname: https://www.allthingstile.net/
- Live homepage title: All Things Tile | Duluth, MN Area Custom Tile Installations
- Live homepage description: Over 15 years experience in remodeling and custom tile installations in bathrooms, kitchens, break rooms, flooring, and more. All Things Tile does it all.
- Current page records: home, /about/, /contact/.
- Yoast supplies canonical tags, WebSite/WebPage/BreadcrumbList JSON-LD, Open Graph and Twitter cards.
- No Google verification meta tag, Google Analytics measurement ID or Tag Manager ID found in the fetched homepage HTML. This is not proof that ownership is unverified or that no external analytics exists.
- Four media records exposed 30 original/derived image URLs. All 30 were copied successfully to matching public/wp-content/uploads paths. This inventory does not prove no unlisted uploads exist; confirm against hosting backup and Search Console.

## Prepared changes

- Preserve homepage title and description; page-specific titles and canonical URLs for all three pages.
- Restore the About page's existing text without changing the main navigation.
- Preserve trailing-slash page URLs, public business contact details and homepage text.
- Restore website/page/breadcrumb structured data; omit the old WordPress SearchAction because the replacement does not implement WordPress site search.
- Preserve the social sharing image at its old WordPress image URL and other exposed media paths.
- Generate a production sitemap and retain /sitemap_index.xml as a permanent redirect to /sitemap.xml.
- Preview HTML, HTTP headers and robots remain excluded from indexing. Production indexing requires BOTH VERCEL_ENV=production AND SITE_INDEXING_ENABLED=true. Do not enable until the launch review passes.
- Support GOOGLE_SITE_VERIFICATION if the existing Search Console property uses an HTML meta tag. Existing verification files must be copied separately if file verification is used.

## Legacy URL preservation

All seven URLs exposed in the old Yoast sitemap are accounted for. The original WordPress starter post and its category/author archive pages are retained at their existing paths, without adding them to the main navigation. The four public attachment-page URLs redirect permanently to their corresponding original image URLs, consistent with the original Yoast canonical targets. All 30 exposed original/derived image files are retained byte-for-byte at their old paths. Known WordPress numeric page, post and attachment IDs redirect to their specific destinations with the numeric query removed to prevent loops. Unknown paths return a real 404; no blanket homepage redirects are used.

The production sitemap lists the six retained HTML pages. Legacy sitemap_index.xml and wp-sitemap.xml permanently redirect to sitemap.xml. Further unlisted URLs, verification files, redirects, or uploads may exist in the WordPress hosting backup. Inspect that backup before cutover; the public API is not a complete hosting inventory.

## Search Console and launch

1. Search Console is optional for this preview setup. The three inspected Google accounts did not expose an All Things Tile property. Do not create or verify one by changing the live site without separate approval. If an existing property is located, preserve its verification method. Preserve any DNS TXT verification and all unrelated DNS/MX records. If hostname and paths remain the same, this is a hosting change; retain the property. Do not use Change of Address for an unchanged URL.
2. Export Performance by page/query (at least recent months, ideally 16 months), Pages indexing, Sitemaps and Links reports. Capture baseline leads and traffic; identify any high-value pages and images.
3. Compare all meaningful URLs, metadata, content, redirects and images on the preview. Check mobile rendering, accessibility, performance, invalid URLs/404 behavior, full contact delivery and spam rejection. Confirm canonical www/apex and HTTP/HTTPS behavior in the final hosting configuration.
4. Confirm the legacy URLs and any additional backup-discovered URLs before launch. Carry over the existing verification method and any actual analytics/conversion tracking without changing IDs or double counting.
5. Only after approval, attach the business domain, set production secrets, enable indexing, rebuild, verify sitemap/robots/HTTP robots headers, and change web-hosting DNS while preserving email records. Check the final domain with Search Console URL Inspection.
6. Monitor indexing, crawl errors, clicks, impressions and delivered inquiries after launch. Keep WordPress hosting/backups available for rollback until the migration is stable. Do not cancel hosting or feed subscriptions prematurely.

## Contact form

Existing delivery uses Resend. Added a managed Turnstile widget with expiration/error handling, token reset after every submission, and server validation of success, action=contact and exact hostname. The form stays disabled until email and human verification are configured; the server fails closed for absent/invalid/expired verification. Existing honeypot, input limits, same-origin check and best-effort per-instance throttling remain. Throttling is not shared across server instances.

Preview-only variables needed:

- RESEND_API_KEY (secret)
- CONTACT_FROM_EMAIL
- CONTACT_TO_EMAIL
- NEXT_PUBLIC_TURNSTILE_SITE_KEY (public)
- TURNSTILE_SECRET_KEY (secret)

Use a real Turnstile widget restricted to the chosen preview hostname; no bypass or test key will be deployed. Resend's onboarding@resend.dev sender can send only to the Resend account email; otherwise use an already verified sender domain. Production sender setup and business recipient delivery must be verified separately. Provider acceptance alone does not prove inbox receipt.

## Verification completed

Production build and TypeScript passed. Six local tests passed: preview route exclusion, feed health, invalid/cross-origin contact rejection, honeypot behavior, server verification rejection/success fixtures, preview indexing interlock. Local HTTP checks verified all three canonical tags/titles, JSON-LD, preview robots/header blocks, sitemap and preserved sharing-image URL. Mock verification tests cover hostname/action mismatch, expiration/replay failure and provider outage. Real managed Turnstile and Resend delivery were subsequently tested on the preview; the user confirmed inbox receipt and Reply addressing mhipsh@gmail.com.

## Primary guidance

- https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
- https://resend.com/docs/knowledge-base/403-error-resend-dev-domain

## Contact release follow-up — December 12, 2026

Contact-only changes were committed to preview/no-supabase as d542761eeee3c6f1c5dc58d8ba40c165932b7212 and deployed as dpl_C8pC8Bpk3S13tzZNK9T6mq8zgvKs. SEO changes above remain local and unshipped. Resend sending-only key and Turnstile secret are sensitive Vercel Preview-only settings; public widget key and sender/recipient config are Preview-only too. Managed widget restricts the stable preview branch hostname; no production DNS/domain/WordPress changes were made.

Real browser contact test succeeded after automatic managed verification. Resend reports Delivered to mark@markhuebsch.com; message details contained mhipsh@gmail.com as the visitor reply address. The user subsequently confirmed personal inbox receipt and correct Reply addressing to mhipsh@gmail.com. No message was sent to Gmail: the onboarding sender is limited to the Resend account email until a sender domain is verified. Hosted health reports Facebook source, 100 posts, email configured, human verification configured, preview=true.

## SEO preview release — December 12, 2026

Preserves homepage Yoast title/description, canonicals, sharing metadata, original image paths and meaningful legacy addresses. Includes page/breadcrumb/website JSON-LD plus business name, published phone/email, website and Duluth service area; no review counts or ratings are invented. Preview noindex is enforced in HTML, headers and robots.txt and cannot be overridden by the launch switch alone. A local launch simulation verified the six-page production sitemap, index/follow output, preview-ribbon removal and crawl rules; production settings were not deployed. Eight local regression tests cover metadata, structured data, preview exclusion, legacy redirects, 404 handling, contact input/origin protection and human-verification rejection fixtures. Search rankings and lead volumes cannot be guaranteed.
