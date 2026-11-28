import Privacy from "@/geldi/views/Privacy";
import { legalMetadata } from "@/geldi/views/meta";

export const metadata = legalMetadata("fr", "privacy");

export default function PrivacyPageFr() {
  return <Privacy lang="fr" />;
}
