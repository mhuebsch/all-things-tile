import { LegacyArchive } from "@/components/legacy-archive";
import { dateArchiveMetadata } from "@/lib/seo";
export const metadata = dateArchiveMetadata("June 2017 - All Things Tile", "/2017/06/");
export default function Archive() { return <LegacyArchive title="June 2017" />; }
