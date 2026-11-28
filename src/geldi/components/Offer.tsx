"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Check, Download, FileText, Lock, Plus, Smartphone } from "lucide-react";
import { bundle, bundleSavings, bundleSeparately, formatPrice, getCopy, partners, plan, planSavings, type Lang } from "@/geldi/lib/content";
import { eyebrow, focusRing } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import BuyButton from "./BuyButton";
import Reveal from "./Reveal";

type Choice = "bundle" | "book";

/** Everything that changes with the toggle. Prices come from lib/shared.ts, words from the copy files. */
function optionsFor(lang: Lang) {
  const t = getCopy(lang);
  return {
    bundle: {
      toggle: t.offer.bundleToggle,
      eyebrow: t.offer.bundleEyebrow,
      title: t.bundle.name,
      lead: t.bundle.lead,
      price: formatPrice(lang, bundle.price),
      was: formatPrice(lang, bundleSeparately),
      wasLabel: t.bundle.separately,
      save: t.bundle.save(formatPrice(lang, bundleSavings)),
      highlights: t.bundle.highlights,
      buy: t.bundle.buy(formatPrice(lang, bundle.price)),
      waiver: t.bundle.withdrawalWaiver,
      product: "bundle" as const,
      finePrint: t.bundle.finePrint as string | null,
    },
    book: {
      toggle: t.offer.planToggle,
      eyebrow: t.plan.tagline,
      title: t.plan.name,
      lead: t.plan.subtitle,
      price: formatPrice(lang, plan.price),
      was: formatPrice(lang, plan.comparePrice),
      wasLabel: "",
      save: t.plan.saveToday(formatPrice(lang, planSavings)),
      highlights: t.plan.highlights,
      buy: t.plan.buy(formatPrice(lang, plan.price)),
      waiver: t.plan.withdrawalWaiver,
      product: "plan" as const,
      finePrint: null as string | null,
    },
  };
}

/** "#book-only" (the closing call to action's link) picks the plan; "#bundle" picks the bundle. */
const fromHash = (): Choice | null =>
  window.location.hash === "#book-only" ? "book" : window.location.hash === "#bundle" ? "bundle" : null;

/**
 * The offer: one card with a Plan + FunFit app / Plan only toggle. Opens on the bundle (best value)
 * when bundle sales are open; otherwise it is the plan alone, with no toggle. One buy button follows
 * the choice; switching remounts it so the tick box is confirmed again for the new wording.
 */
export default function Offer({ lang, bundleOpen }: { lang: Lang; bundleOpen: boolean }) {
  const t = getCopy(lang);
  const OPTIONS = optionsFor(lang);
  const [choice, setChoice] = useState<Choice>(bundleOpen ? "bundle" : "book");

  useEffect(() => {
    if (!bundleOpen) return;
    const sync = () => {
      const c = fromHash();
      if (c) setChoice(c);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [bundleOpen]);

  const o = OPTIONS[bundleOpen ? choice : "book"];
  const isBundle = bundleOpen && choice === "bundle";

  const onToggleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      setChoice((c) => (c === "bundle" ? "book" : "bundle"));
    }
  };

  return (
    <div id="offer" className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
      {/* Anchors for links that open the offer on one choice */}
      <span id="bundle" className="sr-only scroll-mt-24" />
      <span id="book-only" className="sr-only scroll-mt-24" />

      {/* Picture: the cover, plus the FunFit app when the bundle is chosen */}
      <Reveal>
        <div className="rounded-2xl bg-paper-100 px-8 py-10 sm:px-12 sm:py-12">
          <div className={cn("mx-auto flex items-center justify-center", isBundle ? "gap-3 sm:gap-5" : "")}>
            <div className={cn("relative aspect-[1100/1557] shrink-0", isBundle ? "w-[52%] max-w-[15rem]" : "w-full max-w-sm")}>
              <Image
                src={plan.cover}
                alt={t.plan.coverAlt}
                fill
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 24rem, 80vw"
                className="rounded-md object-cover ring-1 ring-ink/10"
              />
            </div>
            {isBundle && (
              <>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper sm:size-11">
                  <Plus className="size-5" strokeWidth={3} />
                </span>
                <div className="flex w-[30%] max-w-[9rem] shrink-0 flex-col items-center text-center">
                  <Image
                    src={partners.funfit.logo}
                    alt={t.offer.appIconAlt}
                    width={144}
                    height={144}
                    className="aspect-square w-full rounded-[22%] shadow-[0_12px_30px_-12px_rgba(10,10,10,0.45)] ring-1 ring-ink/10"
                  />
                  <p className="mt-3 font-display text-2xl leading-none text-ink sm:text-3xl">FunFit</p>
                  <p className="mt-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    {t.offer.premiumYear}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
        <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/60">
          <span>{t.offer.pages(plan.pages)}</span>
          {t.plan.parts.length > 0 && <span>{t.offer.parts(t.plan.parts.length)}</span>}
          <span>{plan.format}</span>
          {isBundle && <span>{t.offer.plusApp}</span>}
        </p>
      </Reveal>

      {/* The card */}
      <Reveal delay={120}>
        <article className="rounded-2xl border border-ink/10 p-7 sm:p-9">
          {bundleOpen && (
            <div
              role="radiogroup"
              aria-label={t.offer.choose}
              onKeyDown={onToggleKey}
              className="mb-7 grid grid-cols-2 gap-1 rounded-2xl bg-paper-100 p-1"
            >
              {(["bundle", "book"] as const).map((c) => {
                const selected = choice === c;
                const opt = OPTIONS[c];
                return (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setChoice(c)}
                    className={cn(
                      "relative flex min-h-16 flex-col items-center justify-center rounded-xl px-3 py-2.5 text-center transition-colors",
                      selected ? "bg-ink text-paper shadow-sm" : "text-ink/70 hover:text-ink",
                      focusRing,
                    )}
                  >
                    {c === "bundle" && (
                      <span className="absolute -top-2.5 right-2 rounded-full bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink sm:right-3">
                        {t.bundle.badge}
                      </span>
                    )}
                    <span className="text-[13px] font-bold leading-tight sm:text-[14px]">{opt.toggle}</span>
                    <span className={cn("mt-0.5 text-[13px] font-semibold", selected ? "text-paper/70" : "text-ink/50")}>
                      {opt.price}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <p className={eyebrow}>{o.eyebrow}</p>
          <h3 className="mt-2 font-display text-5xl leading-[0.9] text-ink sm:text-6xl">{o.title}</h3>
          <p className="mt-4 text-[16px] leading-relaxed text-ink/70">{o.lead}</p>

          <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-2 text-ink">
            <p className="flex items-baseline gap-1.5">
              <span className="font-display text-6xl leading-none">{o.price}</span>
              <span className="text-[13px] font-semibold text-ink/60">{t.currency}</span>
            </p>
            <p className="pb-1 text-[16px] text-ink/60">
              <span className="sr-only">{o.wasLabel ? t.bundle.boughtSeparately : t.plan.regularPrice}</span>
              <s>{o.was}</s>
              {o.wasLabel && <span className="text-[13px]"> {o.wasLabel}</span>}
            </p>
            <p className="mb-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              {o.save}
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {o.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-[15px] text-ink/75">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <BuyButton key={o.product} lang={lang} label={o.buy} className="mt-9" product={o.product} waiver={o.waiver} />

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-semibold text-ink/60">
            <li className="inline-flex items-center gap-1.5">
              <Lock className="size-3.5" />
              {t.offer.secure}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Download className="size-3.5" />
              {t.offer.instant}
            </li>
            {isBundle ? (
              <li className="inline-flex items-center gap-1.5">
                <Smartphone className="size-3.5" />
                {t.offer.phones}
              </li>
            ) : (
              <li className="inline-flex items-center gap-1.5">
                <FileText className="size-3.5" />
                {t.offer.pagesFormat(plan.pages, plan.format)}
              </li>
            )}
          </ul>
          {o.finePrint && <p className="mt-4 text-[12px] leading-relaxed text-ink/60">{o.finePrint}</p>}
        </article>
      </Reveal>
    </div>
  );
}
