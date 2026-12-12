import { NextResponse, type NextRequest } from "next/server";

// Preserve known public WordPress numeric links without a catch-all redirect.
const legacyIds: Record<string, string> = {
  "71": "/", "86": "/about/", "102": "/contact/",
  "1": "/2017/06/28/wordpress-resources-at-siteground/",
  "179": "/wp-content/uploads/2017/07/Shower-tile.jpg",
  "180": "/wp-content/uploads/2017/08/all-things-tile-logo-wt-background.jpg",
  "94": "/wp-content/uploads/2017/07/all-things-tile-contractor-logo-web.png",
  "91": "/wp-content/uploads/2017/07/all-things-tile-contractor-logo.png",
};
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const id = url.searchParams.get("page_id") ?? url.searchParams.get("p") ?? url.searchParams.get("attachment_id");
  if (!id || !Object.hasOwn(legacyIds, id)) return NextResponse.next();
  url.pathname = legacyIds[id];
  for (const key of ["page_id", "p", "attachment_id"]) url.searchParams.delete(key);
  return NextResponse.redirect(url, 308);
}
export const config = { matcher: "/" };
