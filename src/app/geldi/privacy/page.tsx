import Privacy from "@/geldi/views/Privacy";
import { legalMetadata } from "@/geldi/views/meta";

export const metadata = legalMetadata("en", "privacy");

export default function PrivacyPage() {
  return <Privacy lang="en" />;
}
