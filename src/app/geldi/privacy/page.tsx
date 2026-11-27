import type { Metadata } from "next";
import LegalPage from "@/geldi/components/LegalPage";
import { merchant, seller, site, withBase } from "@/geldi/lib/content";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Eric English site handles waitlist and purchase data.",
  alternates: { canonical: withBase("/privacy") },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="October 2026">
      <p>
        {seller.legalName
          ? `This site is operated by ${seller.legalName} on behalf of Eric English, and ${seller.legalName} is responsible for the personal data described here.`
          : "This site is operated on behalf of Eric English."}{" "}
        This policy explains what information is collected when you use the site and how it is used.
      </p>
      <h2>What we collect</h2>
      <p>
        If you join the waitlist, the name and email address you provide are forwarded to our email and
        automation provider so we can tell you when programs launch. We do not keep a separate copy on this
        site. If you purchase a program, it is sold by {merchant.legalName} ({merchant.address}) and the payment
        is processed by Stripe, which handles your payment details under its own privacy policy and shares your
        name and email with {merchant.legalName} so your order can be delivered. Nobody here ever sees or stores
        your full card number.
      </p>
      {bundleSalesOpen() && (
        <p>
          If you buy the bundle (The Blueprint + FunFit Premium), your email address and order details are also
          passed to FunFit so your FunFit account can be unlocked when you sign in with that email. Inside the
          app, FunFit&apos;s own privacy policy applies.
        </p>
      )}
      <h2>How we use it</h2>
      <p>
        To deliver what you asked for: launch updates, purchase receipts and access to your programs. We do
        not sell your information and we do not share it with anyone except the services needed to run the
        site and deliver your order.
      </p>
      <h2>Age</h2>
      <p>
        You must be 13 or older to join the waitlist or buy a program. If you are under 18, ask a parent or
        guardian before signing up or purchasing. If you are under 13, please do not submit your details; if
        we learn we have collected them, we will delete them.
      </p>
      <h2>Cookies and analytics</h2>
      <p>
        The site may use privacy-respecting analytics to understand overall traffic. No personal data is
        shared with advertisers.
      </p>
      <h2>Your rights</h2>
      <p>
        To unsubscribe, or to have your data corrected or deleted, email{" "}
        <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>. Once launch emails begin, every
        message will also carry an unsubscribe link.
      </p>
      <h2>Partner links</h2>
      <p>
        Links to YoungLA, Prozis and FunFit lead to third-party sites and apps with their own policies.
        Discount codes may earn Eric a commission at no extra cost to you.
      </p>
    </LegalPage>
  );
}
