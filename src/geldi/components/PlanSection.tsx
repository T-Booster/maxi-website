import Image from "next/image";
import { ArrowRight, Bell } from "lucide-react";
import {
  bundle,
  bundleSavings,
  bundleSeparately,
  formatPrice,
  getCopy,
  plan,
  planSavings,
  type Lang,
} from "@/geldi/lib/content";
import { btnAccent, container, eyebrowOnDark, focusRingOnDark } from "@/geldi/lib/ui";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";
import { cn } from "@/geldi/lib/cn";
import BuyButton from "./BuyButton";
import Offer from "./Offer";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Shown while plan.ready is false: no price or buy button, just the way onto the waitlist. */
function ComingSoon({ lang }: { lang: Lang }) {
  const t = getCopy(lang).plan;
  const c = t.comingSoon;
  return (
    <section id="plan" className="scroll-mt-20 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow={t.tagline} badge={c.badge} title={t.name} lead={c.teaser} />
        <Reveal className="mt-12">
          <div className="flex flex-col gap-8 rounded-2xl bg-ink p-8 text-paper sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className={eyebrowOnDark}>{c.eyebrow}</p>
              <p className="mt-2 font-display text-5xl leading-none">{c.title}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-paper/70">{c.body}</p>
            </div>
            <a href="#waitlist" className={cn(btnAccent, "h-14 w-full shrink-0 px-7 text-[16px] lg:w-auto")}>
              <Bell className="size-4" />
              {c.cta}
              <ArrowRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PriceBlock({ lang, tone = "light" }: { lang: Lang; tone?: "light" | "dark" }) {
  const t = getCopy(lang);
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
      <p className="flex items-baseline gap-1.5">
        <span className="font-display text-6xl leading-none">{formatPrice(lang, plan.price)}</span>
        <span className={dark ? "text-[13px] font-semibold text-paper/60" : "text-[13px] font-semibold text-ink/60"}>
          {t.currency}
        </span>
      </p>
      <p className={dark ? "pb-1 text-[16px] text-paper/60" : "pb-1 text-[16px] text-ink/60"}>
        <span className="sr-only">{t.plan.regularPrice}</span>
        <s>{formatPrice(lang, plan.comparePrice)}</s>
      </p>
      <p className="mb-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        {t.plan.saveToday(formatPrice(lang, planSavings))}
      </p>
    </div>
  );
}

export default function PlanSection({ lang }: { lang: Lang }) {
  if (!plan.ready) return <ComingSoon lang={lang} />;
  const t = getCopy(lang);
  const open = bundleSalesOpen();
  const price = formatPrice(lang, plan.price);
  const bundlePrice = formatPrice(lang, bundle.price);
  return (
    <section id="plan" className="scroll-mt-20 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow={t.plan.offerEyebrow} badge={t.plan.outNow} title={t.plan.name} lead={t.plan.lead} />

        {/* The offer: Plan + FunFit app (default while bundle sales are open) or Plan only */}
        <Offer lang={lang} bundleOpen={open} />

        {/* Inside the plan */}
        {t.plan.parts.length > 0 && (
          <Reveal className="mt-20 flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-display text-4xl leading-none text-ink sm:text-5xl">{t.plan.inside}</h3>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink/60">
              {t.plan.partsPages(t.plan.parts.length, plan.pages)}
            </p>
          </Reveal>
        )}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.plan.parts.map((part, i) => (
            <Reveal key={part.number} delay={i * 80} className="h-full">
              <div className="h-full rounded-2xl border border-ink/10 p-6">
                <p className="font-display text-lg tracking-[0.14em] text-accent-ink">{part.number}</p>
                <h4 className="mt-1 font-display text-3xl leading-none text-ink">{part.title}</h4>
                <ul className="mt-4 space-y-1.5 text-[14px] text-ink/70">
                  {part.chapters.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Page previews */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.plan.previews.map((p, i) => (
            <Reveal key={p.src} delay={i * 70}>
              <figure>
                <div className="relative aspect-[640/906] overflow-hidden rounded-xl border border-ink/10 bg-paper-100">
                  <Image src={p.src} alt={t.plan.previewAlt(p.label)} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/60">{p.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Closing call to action: the bundle when it is on sale, with a way back to the plan alone */}
        <Reveal className="mt-16">
          {open ? (
            <div className="flex flex-col gap-8 rounded-2xl bg-ink p-8 text-paper sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className={eyebrowOnDark}>{t.bundle.badge}</p>
                <p className="mt-2 font-display text-5xl leading-none">{t.bundle.name}</p>
                <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-2">
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-display text-6xl leading-none">{bundlePrice}</span>
                    <span className="text-[13px] font-semibold text-paper/60">{t.currency}</span>
                  </p>
                  <p className="pb-1 text-[16px] text-paper/60">
                    <span className="sr-only">{t.bundle.boughtSeparately}</span>
                    <s>{formatPrice(lang, bundleSeparately)}</s> <span className="text-[13px]">{t.bundle.separately}</span>
                  </p>
                  <p className="mb-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                    {t.bundle.save(formatPrice(lang, bundleSavings))}
                  </p>
                </div>
              </div>
              <div className="w-full lg:max-w-sm">
                <BuyButton lang={lang} label={t.bundle.buy(bundlePrice)} tone="dark" product="bundle" waiver={t.bundle.withdrawalWaiver} />
                <p className="mt-3 text-center text-[12px] text-paper/60">
                  {t.bundle.checkoutNote}
                  <a href="#book-only" className={cn("rounded-sm underline underline-offset-4 hover:text-paper", focusRingOnDark)}>
                    {t.plan.orPlanOnly(price)}
                  </a>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-8 rounded-2xl bg-ink p-8 text-paper sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className={eyebrowOnDark}>{t.plan.tagline}</p>
                <p className="mt-2 font-display text-5xl leading-none">{t.plan.name}</p>
                <div className="mt-5">
                  <PriceBlock lang={lang} tone="dark" />
                </div>
              </div>
              <div className="w-full lg:max-w-sm">
                <BuyButton lang={lang} label={t.plan.buy(price)} tone="dark" />
                <p className="mt-3 text-center text-[12px] text-paper/60">{t.plan.checkoutNote}</p>
              </div>
            </div>
          )}
        </Reveal>

        <p className="mx-auto mt-6 max-w-2xl text-center text-[12px] leading-relaxed text-ink/60">{t.plan.finePrint}</p>
      </div>
    </section>
  );
}
