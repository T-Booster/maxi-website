import Home from "@/geldi/views/Home";
import { homeMetadata } from "@/geldi/views/meta";

export const metadata = homeMetadata("en");

export default function GeldiPage() {
  return <Home lang="en" />;
}
