import { LegacyArchive } from "@/components/legacy-archive";
import { dateArchiveMetadata } from "@/lib/seo";
export const metadata = dateArchiveMetadata("2017 - All Things Tile", "/2017/");
export default function Archive() { return <LegacyArchive title="2017" />; }
