import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeft, Download, Mail, RefreshCw, Smartphone } from "lucide-react";
import { bundleSupportEmail, getCopy, pagePath, partners, plan, site, withBase, type Lang } from "@/geldi/lib/content";
import { verifyPurchase, type Purchase } from "@/geldi/lib/plan-store";
import { verifyBundlePurchase, type BundlePurchase } from "@/geldi/lib/bundle-store";
import { AppleIcon } from "@/geldi/components/BrandIcons";
import { btnAccent, btnGhost, btnGhostOnDark, btnLight, btnPrimary, container, eyebrow, eyebrowOnDark, focusRing, textLink } from "@/geldi/lib/ui";
import { rateLimited } from "@/geldi/lib/rate-limit";
import { cn } from "@/geldi/lib/cn";

export type OrderSearchParams = Promise<{ session_id?: string | string[]; kind?: string | string[] }>;

function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = getCopy(lang).order;
  return (
    <div lang={lang} className="contents">
      <header className="border-b border-ink/10">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <Link href={pagePath(lang)} className={cn("rounded-sm font-display text-[26px] tracking-[0.08em] text-ink", focusRing)}>
            GELDI<span className="text-accent">.</span>ZHARA
          </Link>
          <Link
            href={pagePath(lang)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-sm text-[12px] font-bold uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" />
            {t.back}
          </Link>
        </div>
      </header>
      <main className="py-16 sm:py-24">
        <div className={container}>{children}</div>
      </main>
    </div>
  );
}

function Problem({
  lang,
  purchase,
  sessionId,
  isBundle = false,
}: {
  lang: Lang;
  purchase: Extract<Purchase, { ok: false }> | Extract<BundlePurchase, { ok: false }>;
  sessionId?: string;
  isBundle?: boolean;
}) {
  const t = getCopy(lang);
  const copy = t.order.problems[purchase.reason];
  const retry = sessionId
    ? `${pagePath(lang, "/thank-you")}?${isBundle ? "kind=bundle&" : ""}session_id=${encodeURIComponent(sessionId)}`
    : pagePath(lang);
  const contact = isBundle ? bundleSupportEmail : site.businessEmail;
  const productName = isBundle ? t.bundle.name : t.plan.name;
  return (
    <div className="mx-auto max-w-xl text-center">
      <p className={cn(eyebrow, "justify-center")}>{t.order.title}</p>
      <h1 className="mt-3 font-display text-5xl leading-[0.95] text-ink sm:text-6xl">{copy.title}</h1>
      <p className="mt-5 text-[16px] leading-relaxed text-ink/70">{copy.body}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        {purchase.reason === "unpaid" || purchase.reason === "unavailable" ? (
          <a href={retry} className={cn(btnPrimary, "h-12 px-6 text-[15px]")}>
            <RefreshCw className="size-4" />
            {t.order.refresh}
          </a>
        ) : (
          <Link href={`${pagePath(lang)}${isBundle ? "#bundle" : "#plan"}`} className={cn(btnPrimary, "h-12 px-6 text-[15px]")}>
            {t.order.see(productName)}
          </Link>
        )}
        <a
          href={`mailto:${contact}?subject=${encodeURIComponent(t.order.emailSubject(productName))}`}
          className={cn(btnGhost, "h-12 px-6 text-[15px]")}
        >
          <Mail className="size-4" />
          {t.order.emailUs}
        </a>
      </div>
    </div>
  );
}

/** The order page after Stripe Checkout: verifies the purchase, then offers the download. */
export default async function Order({ lang, searchParams }: { lang: Lang; searchParams: OrderSearchParams }) {
  const t = getCopy(lang);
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
      <Shell lang={lang}>
        {order.ok ? (
          <BundleConfirmed lang={lang} order={order} sessionId={sessionId as string} />
        ) : (
          <Problem lang={lang} purchase={order} sessionId={sessionId} isBundle />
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
      <Shell lang={lang}>
        <Problem lang={lang} purchase={purchase} sessionId={sessionId} />
      </Shell>
    );
  }

  const downloadHref = `${withBase("/api/download")}?lang=${lang}&session_id=${encodeURIComponent(sessionId as string)}`;
  const o = t.order;
  return (
    <Shell lang={lang}>
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="rounded-2xl bg-paper-100 px-10 py-12 sm:px-16">
          <div className="relative mx-auto aspect-[1100/1557] w-full max-w-xs">
            <Image src={plan.cover} alt={t.plan.coverAlt} fill priority sizes="20rem" className="rounded-md object-cover ring-1 ring-ink/10" />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className={eyebrow}>{o.confirmed}</p>
            {!purchase.livemode && (
              <span className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {o.test}
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] text-ink sm:text-7xl">{o.youreIn(purchase.firstName)}</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">{o.ready}</p>

          <a href={downloadHref} className={cn(btnPrimary, "mt-8 h-14 w-full px-7 text-[16px] sm:w-auto")}>
            <Download className="size-5" />
            {o.download}
          </a>
          <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-ink/60">
            {o.keepLink}{" "}
            <a href={`mailto:${site.businessEmail}`} className={textLink}>
              {site.businessEmail}
            </a>{" "}
            {o.keepLinkTail}
          </p>
          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ink/60">
            {o.waiverDone}{" "}
            <Link href={pagePath(lang, "/terms")} className={textLink}>
              {o.terms}
            </Link>
            ).
          </p>

          {t.plan.startHere.length > 0 && (
            <div className="mt-10 border-t border-ink/10 pt-8">
              <h2 className="font-display text-3xl leading-none text-ink">{o.whereToStart}</h2>
              <ol className="mt-5 space-y-3">
                {t.plan.startHere.map((s) => (
                  <li key={s.page} className="flex gap-4 text-[15px] text-ink/75">
                    <span className="w-16 shrink-0 font-display text-lg tracking-[0.08em] text-accent-ink">{s.page}</span>
                    {s.text}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-10 rounded-2xl bg-ink p-6 text-paper sm:p-7">
            <p className="text-[15px] leading-relaxed text-paper/80">
              {o.partnerBox(t.off(partners.funfit.percent), t.off(partners.youngla.percent))}
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/**
 * Bundle order page: 1) the plan, 2) the FunFit year. The year unlocks when the buyer signs in to
 * FunFit with the email they paid with; the unlock button (maxiai://unlock/<token>) covers a
 * different sign-in email, e.g. Sign in with Apple's hidden address.
 */
function BundleConfirmed({
  lang,
  order,
  sessionId,
}: {
  lang: Lang;
  order: Extract<BundlePurchase, { ok: true }>;
  sessionId: string;
}) {
  const t = getCopy(lang);
  const b = t.order.bundle;
  const downloadHref = `${withBase("/api/download")}?lang=${lang}&kind=bundle&session_id=${encodeURIComponent(sessionId)}`;
  const unlockHref = order.unlockToken ? `maxiai://unlock/${order.unlockToken}` : null;
  const store = partners.funfit;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <p className={eyebrow}>{t.order.confirmed}</p>
        {!order.livemode && (
          <span className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            {t.order.test}
          </span>
        )}
      </div>
      <h1 className="mt-3 font-display text-6xl leading-[0.9] text-ink sm:text-7xl">{t.order.youreIn(order.firstName)}</h1>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">{b.intro}</p>

      {/* 1. The plan */}
      <section className="mt-10 rounded-2xl border border-ink/10 p-7 sm:p-8">
        <p className={eyebrow}>{b.step(1)}</p>
        <h2 className="mt-2 font-display text-4xl leading-none text-ink">{b.planTitle}</h2>
        <a href={downloadHref} className={cn(btnPrimary, "mt-6 h-14 w-full px-7 text-[16px] sm:w-auto")}>
          <Download className="size-5" />
          {t.order.download}
        </a>
        <p className="mt-4 text-[13px] leading-relaxed text-ink/60">{b.planNote}</p>
      </section>

      {/* 2. The FunFit year */}
      <section className="mt-6 rounded-2xl bg-ink p-7 text-paper sm:p-8">
        <p className={eyebrowOnDark}>{b.step(2)}</p>
        <h2 className="mt-2 font-display text-4xl leading-none">{b.appTitle}</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-paper/80">
          {b.appLead} <span className="font-semibold text-paper">{order.email ?? b.appEmailFallback}</span>
          {b.appTail}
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
            <p className="text-[14px] leading-relaxed text-paper/75">{b.otherEmail}</p>
            <a href={unlockHref} className={cn(btnAccent, "mt-4 h-12 w-full px-5 text-[15px] sm:w-auto")}>
              <Smartphone className="size-4" />
              {b.unlock}
            </a>
          </div>
        )}
      </section>

      <p className="mt-6 text-[13px] leading-relaxed text-ink/60">
        {b.footer}{" "}
        <a href={`mailto:${bundleSupportEmail}`} className={textLink}>
          {bundleSupportEmail}
        </a>{" "}
        {b.footerTail}{" "}
        <Link href={pagePath(lang, "/terms#bundle")} className={textLink}>
          {t.order.terms}
        </Link>
        ).
      </p>
    </div>
  );
}
