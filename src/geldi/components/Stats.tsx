import { getCopy, type Lang } from "@/geldi/lib/content";
import Reveal from "./Reveal";

/** Black band: the first of the three colors used as a banner. */
export default function Stats({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  return (
    <section className="bg-ink text-paper" aria-label={t.statsLabel}>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 sm:px-8 lg:grid-cols-4">
        {t.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 80}
            className="border-paper/10 px-5 py-8 odd:border-r [&:nth-child(-n+2)]:border-b sm:px-6 lg:border-r lg:py-10 lg:last:border-r-0 lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <p className="font-display text-4xl leading-none sm:text-5xl">{s.value}</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-paper/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
