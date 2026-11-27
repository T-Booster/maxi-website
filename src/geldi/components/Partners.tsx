import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { partners } from "@/geldi/lib/content";
import { btnGhost, btnGhostOnDark, btnLight, btnPrimary, container, eyebrow, eyebrowOnDark, newTabHint } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import { AppleIcon, InstagramIcon } from "./BrandIcons";
import CopyCode from "./CopyCode";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Partners() {
  const { youngla, funfit, prozis, code } = partners;

  return (
    <section id="partners" className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow={`Code ${code}`}
          title="Partners & discounts"
          lead="The brands I actually use. One code works everywhere, and FunFit is the app I helped build."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* YoungLA: white card */}
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-7 sm:p-9">
              <div className="flex items-center gap-4">
                <Image src={youngla.logo} alt="YoungLA logo" width={64} height={64} className="size-16 shrink-0 rounded-xl object-cover" />
                <div>
                  <p className={eyebrow}>{youngla.tagline}</p>
                  <h3 className="mt-1 font-display text-4xl leading-none text-ink">{youngla.name}</h3>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-ink/70">{youngla.blurb}</p>

              {/* The code box is the one black block inside the white card */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-ink p-5 text-paper">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/60">Use code</p>
                  <p className="mt-1 font-display text-6xl leading-none tracking-[0.08em]">{code}</p>
                </div>
                <div className="flex w-full flex-col items-start gap-2 sm:w-auto sm:items-end">
                  <p className="font-display text-4xl leading-none text-accent">{youngla.discount}</p>
                  <CopyCode code={code} tone="dark" />
                </div>
              </div>
              <p className="mt-3 text-[12px] text-ink/55">{youngla.finePrint}</p>

              <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
                <a href={youngla.url} {...external} className={cn(btnPrimary, "h-12 flex-1 text-[15px]")}>
                  Shop YoungLA
                  <span className="sr-only">{newTabHint}</span>
                  <ArrowUpRight className="size-4" />
                </a>
                <a href={youngla.instagram} {...external} className={cn(btnGhost, "h-12 px-5 text-[15px]")}>
                  <InstagramIcon className="size-[18px]" />
                  @youngla
                  <span className="sr-only"> on Instagram{newTabHint}</span>
                </a>
              </div>
            </article>
          </Reveal>

          {/* FunFit: black card */}
          <Reveal delay={120} className="h-full">
            <article className="flex h-full flex-col rounded-2xl bg-ink p-7 text-paper sm:p-9">
              <div className="flex items-center gap-4">
                <Image src={funfit.logo} alt="FunFit app icon" width={64} height={64} className="size-16 shrink-0" />
                <div>
                  <p className={eyebrowOnDark}>{funfit.tagline}</p>
                  <h3 className="mt-1 font-display text-4xl leading-none">{funfit.name}</h3>
                </div>
              </div>

              <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-paper/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-paper/80">
                <span className="size-1.5 rounded-full bg-accent" />
                {funfit.role}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-paper/75">{funfit.blurb}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {funfit.features.map((f) => (
                  <li key={f} className="rounded-full border border-paper/20 px-3 py-1.5 text-[12px] font-semibold text-paper/85">
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                <a href={funfit.appStoreUrl} {...external} className={cn(btnLight, "h-12 flex-1 text-[15px]")}>
                  <AppleIcon className="size-[18px]" />
                  App Store
                  <span className="sr-only">{newTabHint}</span>
                </a>
                {funfit.playStoreUrl && (
                  <a href={funfit.playStoreUrl} {...external} className={cn(btnGhostOnDark, "h-12 flex-1 text-[15px]")}>
                    <Play className="size-[18px]" />
                    Google Play
                    <span className="sr-only">{newTabHint}</span>
                  </a>
                )}
                <a
                  href={funfit.instagram}
                  {...external}
                  className={cn(btnGhostOnDark, "h-12 px-4 text-[15px]")}
                  aria-label={`@funfitapp on Instagram${newTabHint}`}
                  title="FunFit on Instagram"
                >
                  <InstagramIcon className="size-[18px]" />
                </a>
              </div>
              <p className="mt-4 text-[12px] text-paper/60">
                Free to download. Use code <span className="font-bold text-paper">{code}</span> inside the app.{" "}
                <a
                  href={funfit.website}
                  {...external}
                  className="rounded-sm text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  funfit.ai<span className="sr-only">{newTabHint}</span>
                </a>
              </p>
            </article>
          </Reveal>
        </div>

        {/* Prozis strip */}
        <Reveal delay={200}>
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-ink/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:mt-6">
            <p className="text-[15px] text-ink/70">
              Also fuelled by <span className="font-display text-xl tracking-wider text-ink">{prozis.name}</span>
              <span className="text-ink/40"> · </span>
              {prozis.blurb}
            </p>
            <a href={prozis.url} {...external} className={cn(btnGhost, "h-11 shrink-0 px-5 text-[13px]")}>
              Shop Prozis
              <span className="sr-only">{newTabHint}</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
