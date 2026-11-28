import { getCopy } from "@/geldi/lib/content";
import { ogSize, renderOg } from "@/geldi/views/og";

export const alt = getCopy("en").meta.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOg("en");
}
