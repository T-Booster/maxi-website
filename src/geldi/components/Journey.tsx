import { getCopy, images, type Lang } from "@/geldi/lib/content";
import { container } from "@/geldi/lib/ui";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Journey({ lang }: { lang: Lang }) {
  const journey = getCopy(lang).journey;
  return (
    <section id="journey" className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28">
      <div className={`${container} grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20`}>
        <div>
          <SectionHeading eyebrow={journey.eyebrow} title={journey.title} />

          <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink/75">
            {journey.story.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <blockquote className="mt-9 border-l-2 border-accent pl-5 font-display text-3xl leading-[1.05] tracking-[0.02em] text-ink sm:text-4xl">
              &ldquo;{journey.quote}&rdquo;
            </blockquote>
          </Reveal>

          {images.journey && (
            <Reveal delay={300} className="mt-10">
              <div className="relative aspect-[16/10] w-full">
                <Photo
                  src={images.journey}
                  alt={journey.photoAlt}
                  position="top"
                  className="rounded-2xl"
                  sizes="(min-width: 1024px) 45vw, 92vw"
                />
              </div>
            </Reveal>
          )}
        </div>

        <ol className="relative ml-2 border-l border-ink/15 pl-8 sm:pl-10 lg:mt-4">
          {journey.timeline.map((t, i) => {
            const last = i === journey.timeline.length - 1;
            return (
              <li key={t.year + t.title} className="relative pb-10 last:pb-0">
                <Reveal delay={i * 70}>
                  <span
                    aria-hidden
                    className={`absolute -left-[41px] top-1.5 size-[18px] rounded-full border-2 border-ink ring-4 ring-paper sm:-left-[49px] ${
                      last ? "bg-accent border-accent" : "bg-paper"
                    }`}
                  />
                  <p className="font-display text-lg tracking-[0.14em] text-accent-ink">{t.year}</p>
                  <h3 className="mt-1 font-display text-3xl leading-none text-ink sm:text-[34px]">{t.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink/65">{t.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
