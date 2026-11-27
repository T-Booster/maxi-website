import Image from "next/image";
import { plan, planSavings, bundle, bundleSavings, bundleSeparately, formatUsd } from "@/geldi/lib/content";
import { container, eyebrowOnDark, focusRingOnDark } from "@/geldi/lib/ui";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";
import { cn } from "@/geldi/lib/cn";
import BuyButton from "./BuyButton";
import Offer from "./Offer";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const price = formatUsd(plan.price);
const compare = formatUsd(plan.comparePrice);
const savings = formatUsd(planSavings);
const buyLabel = `Get ${plan.name} · ${price}`;
const bundlePrice = formatUsd(bundle.price);
const bundleWas = formatUsd(bundleSeparately);
const bundleSave = formatUsd(bundleSavings);

function PriceBlock({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
      <p className="flex items-baseline gap-1.5">
        <span className="font-display text-6xl leading-none">{price}</span>
        <span className={dark ? "text-[13px] font-semibold text-paper/60" : "text-[13px] font-semibold text-ink/60"}>USD</span>
      </p>
      <p className={dark ? "pb-1 text-[16px] text-paper/60" : "pb-1 text-[16px] text-ink/60"}>
        <span className="sr-only">Regular price </span>
        <s>{compare}</s>
      </p>
      <p className="mb-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        Save {savings} USD today
      </p>
    </div>
  );
}

export default function PlanSection() {
  const open = bundleSalesOpen();
  return (
    <section id="plan" className="scroll-mt-20 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="The offer"
          badge="Out now"
          title={plan.name}
          lead="Everything I've learned in 3 years, in one book. Training, food, recovery and mindset, written so you can start today."
        />

        {/* The offer: Book + FunFit app (default while bundle sales are open) or Book only */}
        <Offer bundleOpen={open} />

        {/* Inside the book */}
        <Reveal className="mt-20 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-4xl leading-none text-ink sm:text-5xl">Inside the book</h3>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink/60">
            4 parts · {plan.pages} pages
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plan.parts.map((part, i) => (
            <Reveal key={part.number} delay={i * 80} className="h-full">
              <div className="h-full rounded-2xl border border-ink/10 p-6">
                <p className="font-display text-lg tracking-[0.14em] text-accent-ink">Part {part.number}</p>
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
          {plan.previews.map((p, i) => (
            <Reveal key={p.src} delay={i * 70}>
              <figure>
                <div className="relative aspect-[640/906] overflow-hidden rounded-xl border border-ink/10 bg-paper-100">
                  <Image src={p.src} alt={`${plan.name} preview: ${p.label}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/60">{p.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Closing call to action: the bundle when it is on sale, with a way back to the book alone */}
        <Reveal className="mt-16">
          {open ? (
            <div className="flex flex-col gap-8 rounded-2xl bg-ink p-8 text-paper sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className={eyebrowOnDark}>{bundle.badge}</p>
                <p className="mt-2 font-display text-5xl leading-none">{bundle.name}</p>
                <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-2">
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-display text-6xl leading-none">{bundlePrice}</span>
                    <span className="text-[13px] font-semibold text-paper/60">USD</span>
                  </p>
                  <p className="pb-1 text-[16px] text-paper/60">
                    <span className="sr-only">Bought separately </span>
                    <s>{bundleWas}</s> <span className="text-[13px]">separately</span>
                  </p>
                  <p className="mb-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                    Save {bundleSave} USD
                  </p>
                </div>
              </div>
              <div className="w-full lg:max-w-sm">
                <BuyButton label={`Get the bundle · ${bundlePrice}`} tone="dark" product="bundle" waiver={bundle.withdrawalWaiver} />
                <p className="mt-3 text-center text-[12px] text-paper/60">
                  Secure checkout by Stripe ·{" "}
                  <a href="#book-only" className={cn("rounded-sm underline underline-offset-4 hover:text-paper", focusRingOnDark)}>
                    or the book only, {price}
                  </a>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-8 rounded-2xl bg-ink p-8 text-paper sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className={eyebrowOnDark}>{plan.tagline}</p>
                <p className="mt-2 font-display text-5xl leading-none">{plan.name}</p>
                <div className="mt-5">
                  <PriceBlock tone="dark" />
                </div>
              </div>
              <div className="w-full lg:max-w-sm">
                <BuyButton label={buyLabel} tone="dark" />
                <p className="mt-3 text-center text-[12px] text-paper/60">Secure checkout by Stripe · Instant download</p>
              </div>
            </div>
          )}
        </Reveal>

        <p className="mx-auto mt-6 max-w-2xl text-center text-[12px] leading-relaxed text-ink/60">{plan.finePrint}</p>
      </div>
    </section>
  );
}
