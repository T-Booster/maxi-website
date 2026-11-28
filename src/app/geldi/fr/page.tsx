import Home from "@/geldi/views/Home";
import { homeMetadata } from "@/geldi/views/meta";

export const metadata = homeMetadata("fr");

export default function GeldiPageFr() {
  return <Home lang="fr" />;
}
