import { ArrowRight } from "lucide-react";
import { getCopy, images, site, type Lang } from "@/geldi/lib/content";
import { btnGhost, btnPrimary } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import Photo from "./Photo";
import SocialLinks from "./SocialLinks";

/** Above-the-fold content animates with CSS only, so it never waits on hydration. */
const rise = "animate-rise motion-reduce:animate-none";
/** Lift-only variant for LCP candidates (no opacity change, painted from frame one). */
const riseSolid = "animate-rise-solid motion-reduce:animate-none";

export default function Hero({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const hero = t.hero;
  return (
    <section className="pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <h1
            className={cn(
              "font-display text-[clamp(4.75rem,14vw,10rem)] leading-[0.86] tracking-[0.01em] text-ink [animation-delay:60ms]",
              riseSolid,
            )}
          >
            {hero.headline[0]}{" "}
            <br />
            {hero.headline[1].replace(/\.$/, "")}
            <span className="text-accent">.</span>{" "}
            <br />
            <span className="text-outline">{hero.headlineOutline}</span>
          </h1>

          <p className={cn("mt-7 max-w-xl text-[16px] leading-relaxed text-ink/65 sm:text-[17px] [animation-delay:120ms]", rise)}>
            {hero.sub}
          </p>

          <div className={cn("mt-9 flex flex-wrap gap-3 [animation-delay:180ms]", rise)}>
            <a href={t.mainCta.href} className={cn(btnPrimary, "h-12 px-6 text-[15px]")}>
              {t.mainCta.label}
              <ArrowRight className="size-4" />
            </a>
            <a href={hero.secondaryCta.href} className={cn(btnGhost, "h-12 px-6 text-[15px]")}>
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className={cn("mt-10 flex flex-wrap items-center gap-4 [animation-delay:240ms]", rise)}>
            <SocialLinks lang={lang} />
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink/50">{site.handle}</span>
          </div>
        </div>

        <div className={cn("relative [animation-delay:120ms]", riseSolid)}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
            <Photo
              src={images.hero}
              alt={hero.photoAlt}
              priority
              label={hero.photoPlaceholder}
              className="rounded-2xl"
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 28rem, 92vw"
            />

            {/* Two flat ink pills, one per corner, kept clear of the image's own content */}
            <div className="absolute -left-2 top-5 flex items-center gap-2 rounded-full bg-ink px-4 py-2 sm:-left-5">
              <span className="size-2 animate-pulse-dot rounded-full bg-accent motion-reduce:animate-none" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper">{hero.pill}</span>
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-ink px-4 py-3 sm:-right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/60">{hero.card.label}</p>
              <p className="font-display text-2xl leading-none text-paper">{hero.card.value}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
