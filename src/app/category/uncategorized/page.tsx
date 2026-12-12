import { LegacyArchive } from "@/components/legacy-archive";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Uncategorized Archives - All Things Tile", "/category/uncategorized/");
export default function Archive() { return <LegacyArchive title="Uncategorized" />; }
