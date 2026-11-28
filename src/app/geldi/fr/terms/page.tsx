import Terms from "@/geldi/views/Terms";
import { legalMetadata } from "@/geldi/views/meta";

export const metadata = legalMetadata("fr", "terms");

export default function TermsPageFr() {
  return <Terms lang="fr" />;
}
