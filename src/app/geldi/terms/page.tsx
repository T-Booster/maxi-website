import Terms from "@/geldi/views/Terms";
import { legalMetadata } from "@/geldi/views/meta";

export const metadata = legalMetadata("en", "terms");

export default function TermsPage() {
  return <Terms lang="en" />;
}
