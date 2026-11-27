import type { Metadata } from "next";
import LegalPage from "@/geldi/components/LegalPage";
import { plan, bundle, bundleSupportEmail, merchant, seller, site, withBase } from "@/geldi/lib/content";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for buying and using The Blueprint by Eric English.",
  alternates: { canonical: withBase("/terms") },
  robots: { index: false, follow: true },
};

/** Legal notice required for a French seller (LCEN). Rows with no value are left out. */
const sellerDetails = [
  { label: "Publisher", value: [seller.legalName, seller.legalForm].filter(Boolean).join(", ") },
  { label: "Share capital", value: seller.shareCapital },
  { label: "Registered office", value: seller.address },
  { label: "Registration", value: seller.registration },
  { label: "VAT", value: seller.vat },
  { label: "Publication director", value: seller.publicationDirector },
  { label: "Hosting", value: seller.host },
].filter((row) => row.value);

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="October 2026">
      <p>
        By using this site or purchasing a program you agree to these terms. Please read them before you buy.
      </p>
      <h2>Digital products</h2>
      <p>
        The Blueprint is a digital PDF. Everything sold on this site is sold by {merchant.legalName}{" "}
        ({merchant.address}). Payment is processed securely by Stripe, and your download link appears on the
        order page as soon as the payment is confirmed.
      </p>
      <h2>Right to cancel</h2>
      <p>
        If you buy as a consumer in the EU or UK, you normally have 14 days to cancel an online purchase. For
        digital content that right ends once delivery begins, but only if you agree to it. Before checkout you
        tick a box confirming: &ldquo;{plan.withdrawalWaiver}&rdquo; So once your download is available,
        the purchase can&apos;t be cancelled or refunded for a change of mind.
      </p>
      <p>
        This never affects your rights if the file is faulty, doesn&apos;t match its description or you were
        charged in error. Email <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a> and we will
        put it right.
      </p>
      {bundleSalesOpen() && (
        <>
          <h2 id="bundle">{bundle.name}</h2>
          <p>
            The bundle is sold by {merchant.legalName} ({merchant.address}). It includes {plan.name} as a
            PDF, delivered on the order page, and one year of FunFit Premium in the FunFit app.
          </p>
          <p>
            FunFit Premium unlocks when you sign in to the FunFit app with the email address you paid with, or with
            the unlock button on your order page, and it runs for one year from that day. It is a single payment: it
            does not renew and you will not be charged again. If you also hold an App Store or Google Play
            subscription, that subscription is billed by Apple or Google as usual and you manage it there.
          </p>
          <p>
            Before checkout you tick a box confirming: &ldquo;{bundle.withdrawalWaiver}&rdquo; So once both are
            available, the bundle can&apos;t be cancelled or refunded for a change of mind. Your rights for a faulty
            product, a service that doesn&apos;t work or a charge made in error are not affected: email{" "}
            <a href={`mailto:${bundleSupportEmail}`}>{bundleSupportEmail}</a>. A refunded bundle ends the Premium
            access and the book in the app.
          </p>
        </>
      )}
      <h2>Personal use only</h2>
      <p>
        Your copy is licensed to you for personal use. Sharing, reselling or redistributing the file, your
        download link or any part of the book is not permitted.
      </p>
      <h2>Age</h2>
      <p>
        You must be 13 or older to use the waitlist or buy a program. If you are under 18, a parent or
        guardian must agree to these terms on your behalf and should be involved in your training.
      </p>
      <h2>Not medical advice</h2>
      <p>
        Content on this site and in the programs is general fitness information, not medical advice. Check
        with a doctor before starting any new training or nutrition plan, especially if you are under 18, have
        a medical condition or are pregnant. You train at your own risk, and results vary from person to
        person.
      </p>
      <h2>Partner codes</h2>
      <p>
        Discount codes for YoungLA, Prozis and FunFit are provided by those brands and subject to their own
        terms. Availability and percentages may change without notice.
      </p>
      <h2>Changes</h2>
      <p>These terms may be updated from time to time. The date at the top shows the latest version.</p>
      {seller.legalName && (
        <>
          <h2 id="seller">Seller and legal notice</h2>
          <p>
            This site is published by {seller.legalName} on behalf of {site.name}. Products are sold by{" "}
            {merchant.legalName}, {merchant.address}.
          </p>
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-[auto_1fr]">
            {sellerDetails.map((row) => (
              <div key={row.label} className="contents">
                <dt className="font-semibold text-ink">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <dt className="font-semibold text-ink">Contact</dt>
            <dd>
              <a href={`mailto:${seller.email}`}>{seller.email}</a>
            </dd>
          </dl>
        </>
      )}
    </LegalPage>
  );
}
