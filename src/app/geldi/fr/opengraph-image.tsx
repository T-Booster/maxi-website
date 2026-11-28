import { getCopy } from "@/geldi/lib/content";
import { ogSize, renderOg } from "@/geldi/views/og";

export const alt = getCopy("fr").meta.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImageFr() {
  return renderOg("fr");
}
