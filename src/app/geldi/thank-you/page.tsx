import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeft, Download, Mail, RefreshCw, Smartphone } from "lucide-react";
import { base, plan, bundle, bundleSupportEmail, partners, site, withBase } from "@/geldi/lib/content";
import { verifyPurchase, type Purchase } from "@/geldi/lib/plan-store";
import { verifyBundlePurchase, type BundlePurchase } from "@/geldi/lib/bundle-store";
import { AppleIcon } from "@/geldi/components/BrandIcons";
import { btnAccent, btnGhost, btnGhostOnDark, btnLight, btnPrimary, container, eyebrow, eyebrowOnDark, focusRing, textLink } from "@/geldi/lib/ui";
import { rateLimited } from "@/geldi/lib/rate-limit";
import { cn } from "@/geldi/lib/cn";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false, follow: false },
  // The URL carries the buyer's private download key; never send it to other sites.
  referrer: "no-referrer",
};

type Props = { searchParams: Promise<{ session_id?: string | string[]; kind?: string | string[] }> };

const startHere = [
  { page: "p. 19", text: "Read Training as a Teen first. It's the stuff nobody told me." },
  { page: "p. 20–21", text: "Pick your program: Starting at Home or Your First Gym Program." },
  { page: "p. 37", text: "Tick off Your First 30 Days, then send me your day 1 and day 30 photos." },
];

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-ink/10">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <Link href={base} className={cn("rounded-sm font-display text-[26px] tracking-[0.08em] text-ink", focusRing)}>
            ERIC<span className="text-accent">.</span>ENGLISH
          </Link>
          <Link
            href={base}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-sm text-[12px] font-bold uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" />
            Back home
          </Link>
        </div>
      </header>
      <main className="py-16 sm:py-24">
        <div className={container}>{children}</div>
      </main>
    </>
  );
}

function Problem({
  purchase,
  sessionId,
  isBundle = false,
}: {
  purchase: Extract<Purchase, { ok: false }> | Extract<BundlePurchase, { ok: false }>;
  sessionId?: string;
  isBundle?: boolean;
}) {
  const copy = {
    invalid: {
      title: "We couldn't find that order.",
      body: "This link doesn't include a valid order. Use the link you were sent to right after paying, or email us the address you paid with and we'll send you your copy.",
    },
    unpaid: {
      title: "Your payment is still processing.",
      body: "Your bank is still confirming the payment. Refresh this page in a minute and your download will be here.",
    },
    refunded: {
      title: "This order was refunded.",
      body: "The download is no longer available for this order. If that's a mistake, email us and we'll sort it out.",
    },
    unavailable: {
      title: "Downloads are temporarily unavailable.",
      body: "Your purchase is safe. Try again in a few minutes, or email us the address you paid with.",
    },
  }[purchase.reason];

  const retry = sessionId
    ? `${base}/thank-you?${isBundle ? "kind=bundle&" : ""}session_id=${encodeURIComponent(sessionId)}`
    : "/";
  const contact = isBundle ? bundleSupportEmail : site.businessEmail;
  const productName = isBundle ? bundle.name : plan.name;
  return (
    <div className="mx-auto max-w-xl text-center">
      <p className={cn(eyebrow, "justify-center")}>Your order</p>
      <h1 className="mt-3 font-display text-5xl leading-[0.95] text-ink sm:text-6xl">{copy.title}</h1>
      <p className="mt-5 text-[16px] leading-relaxed text-ink/70">{copy.body}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        {purchase.reason === "unpaid" || purchase.reason === "unavailable" ? (
          <a href={retry} className={cn(btnPrimary, "h-12 px-6 text-[15px]")}>
            <RefreshCw className="size-4" />
            Refresh
          </a>
        ) : (
          <Link href={isBundle ? withBase("#bundle") : withBase("#plan")} className={cn(btnPrimary, "h-12 px-6 text-[15px]")}>
            See {productName}
          </Link>
        )}
        <a href={`mailto:${contact}?subject=${encodeURIComponent(`${productName} order`)}`} className={cn(btnGhost, "h-12 px-6 text-[15px]")}>
          <Mail className="size-4" />
          Email us
        </a>
      </div>
    </div>
  );
}

export default async function ThankYouPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = params.session_id;
  const sessionId = Array.isArray(raw) ? raw[0] : raw;
  const kind = Array.isArray(params.kind) ? params.kind[0] : params.kind;

  // Each view asks Stripe about the order, so cap how often one visitor can do that.
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (kind === "bundle") {
    let order: BundlePurchase;
    try {
      order = rateLimited(`thankyou:${ip}`, 20) ? { ok: false, reason: "unavailable" } : await verifyBundlePurchase(sessionId);
    } catch (err) {
      console.error("[thank-you] bundle verification failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
      order = { ok: false, reason: "unavailable" };
    }
    return (
      <Shell>
        {order.ok ? (
          <BundleConfirmed order={order} sessionId={sessionId as string} />
        ) : (
          <Problem purchase={order} sessionId={sessionId} isBundle />
        )}
      </Shell>
    );
  }

  let purchase: Purchase;
  try {
    purchase = rateLimited(`thankyou:${ip}`, 20) ? { ok: false, reason: "unavailable" } : await verifyPurchase(sessionId);
  } catch (err) {
    console.error("[thank-you] verification failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    purchase = { ok: false, reason: "unavailable" };
  }

  if (!purchase.ok) {
    return (
      <Shell>
        <Problem purchase={purchase} sessionId={sessionId} />
      </Shell>
    );
  }

  const downloadHref = `${base}/api/download?session_id=${encodeURIComponent(sessionId as string)}`;
  return (
    <Shell>
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="rounded-2xl bg-paper-100 px-10 py-12 sm:px-16">
          <div className="relative mx-auto aspect-[1100/1557] w-full max-w-xs">
            <Image src={plan.cover} alt={plan.coverAlt} fill priority sizes="20rem" className="rounded-md object-cover ring-1 ring-ink/10" />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className={eyebrow}>Order confirmed</p>
            {!purchase.livemode && (
              <span className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Test purchase
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] text-ink sm:text-7xl">
            You&apos;re in{purchase.firstName ? `, ${purchase.firstName}` : ""}.
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">
            Your copy of {plan.name} is ready. Download it now and keep it on your phone so it&apos;s with you in the gym.
          </p>

          <a href={downloadHref} className={cn(btnPrimary, "mt-8 h-14 w-full px-7 text-[16px] sm:w-auto")}>
            <Download className="size-5" />
            Download {plan.name} (PDF)
          </a>
          <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-ink/60">
            Bookmark this page: this link is your copy, so keep it somewhere safe and please don&apos;t share it. Lost it?
            Email{" "}
            <a href={`mailto:${site.businessEmail}`} className={textLink}>
              {site.businessEmail}
            </a>{" "}
            from the address you paid with.
          </p>
          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ink/60">
            You asked for immediate access at checkout, so the 14-day right to cancel ended when your download became
            available. A faulty file is always put right (see{" "}
            <Link href={withBase("/terms")} className={textLink}>
              Terms
            </Link>
            ).
          </p>

          <div className="mt-10 border-t border-ink/10 pt-8">
            <h2 className="font-display text-3xl leading-none text-ink">Where to start</h2>
            <ol className="mt-5 space-y-3">
              {startHere.map((s) => (
                <li key={s.page} className="flex gap-4 text-[15px] text-ink/75">
                  <span className="w-16 shrink-0 font-display text-lg tracking-[0.08em] text-accent-ink">{s.page}</span>
                  {s.text}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 rounded-2xl bg-ink p-6 text-paper sm:p-7">
            <p className="text-[15px] leading-relaxed text-paper/80">
              Track every set and meal the way I do in <span className="font-semibold text-paper">{partners.funfit.name}</span>,
              and gear up at <span className="font-semibold text-paper">{partners.youngla.name}</span>. Code{" "}
              <span className="font-display text-xl tracking-[0.08em] text-accent">{partners.code}</span> works on both.
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/**
 * Bundle order page: 1) the book, 2) the FunFit year. The year unlocks when the buyer signs in to
 * FunFit with the email they paid with; the unlock button (maxiai://unlock/<token>) covers a
 * different sign-in email, e.g. Sign in with Apple's hidden address.
 */
function BundleConfirmed({ order, sessionId }: { order: Extract<BundlePurchase, { ok: true }>; sessionId: string }) {
  const downloadHref = `${base}/api/download?kind=bundle&session_id=${encodeURIComponent(sessionId)}`;
  const unlockHref = order.unlockToken ? `maxiai://unlock/${order.unlockToken}` : null;
  const store = partners.funfit;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <p className={eyebrow}>Order confirmed</p>
        {!order.livemode && (
          <span className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            Test purchase
          </span>
        )}
      </div>
      <h1 className="mt-3 font-display text-6xl leading-[0.9] text-ink sm:text-7xl">
        You&apos;re in{order.firstName ? `, ${order.firstName}` : ""}.
      </h1>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">
        Two things to grab: your book right now, and your year of FunFit Premium in the app.
      </p>

      {/* 1. The book */}
      <section className="mt-10 rounded-2xl border border-ink/10 p-7 sm:p-8">
        <p className={eyebrow}>Step 1</p>
        <h2 className="mt-2 font-display text-4xl leading-none text-ink">Your book</h2>
        <a href={downloadHref} className={cn(btnPrimary, "mt-6 h-14 w-full px-7 text-[16px] sm:w-auto")}>
          <Download className="size-5" />
          Download {plan.name} (PDF)
        </a>
        <p className="mt-4 text-[13px] leading-relaxed text-ink/60">
          Bookmark this page: this link is your copy, so please don&apos;t share it. The book is also waiting in
          your FunFit account, on Eric&apos;s profile.
        </p>
      </section>

      {/* 2. The FunFit year */}
      <section className="mt-6 rounded-2xl bg-ink p-7 text-paper sm:p-8">
        <p className={eyebrowOnDark}>Step 2</p>
        <h2 className="mt-2 font-display text-4xl leading-none">Your year of FunFit Premium</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-paper/80">
          Download FunFit and sign in with{" "}
          <span className="font-semibold text-paper">{order.email ?? "the email you paid with"}</span>. Premium unlocks
          by itself, and your year starts that day.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={store.appStoreUrl} target="_blank" rel="noopener" className={cn(btnLight, "h-12 px-5 text-[15px]")}>
            <AppleIcon className="size-4" />
            App Store
          </a>
          {store.playStoreUrl && (
            <a href={store.playStoreUrl} target="_blank" rel="noopener" className={cn(btnGhostOnDark, "h-12 px-5 text-[15px]")}>
              Google Play
            </a>
          )}
        </div>
        {unlockHref && (
          <div className="mt-7 border-t border-paper/15 pt-6">
            <p className="text-[14px] leading-relaxed text-paper/75">
              Signed in with Apple and hid your email, or already use FunFit with another email? Open this page on
              that phone, with FunFit installed and signed in, and tap:
            </p>
            <a href={unlockHref} className={cn(btnAccent, "mt-4 h-12 w-full px-5 text-[15px] sm:w-auto")}>
              <Smartphone className="size-4" />
              Unlock FunFit on this phone
            </a>
          </div>
        )}
      </section>

      <p className="mt-6 text-[13px] leading-relaxed text-ink/60">
        One payment, nothing renews. You asked for immediate access at checkout, so the 14-day right to cancel
        ended once your download and FunFit Premium became available. Anything not working? Email{" "}
        <a href={`mailto:${bundleSupportEmail}`} className={textLink}>
          {bundleSupportEmail}
        </a>{" "}
        from the address you paid with (see{" "}
        <Link href={withBase("/terms#bundle")} className={textLink}>
          Terms
        </Link>
        ).
      </p>
    </div>
  );
}
