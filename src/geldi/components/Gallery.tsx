import { ArrowUpRight } from "lucide-react";
import { gallery, getCopy, images, site, type Lang } from "@/geldi/lib/content";
import { btnGhost, container, eyebrowOnDark, focusRing } from "@/geldi/lib/ui";
import { InstagramIcon } from "./BrandIcons";
import { cn } from "@/geldi/lib/cn";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** 7 slots: one 2x2 feature, four 1x1, two 2x1 */
const spans7 = ["md:col-span-2 md:row-span-2", "", "", "", "", "col-span-2", "col-span-2"];
/**
 * Up to 4 photos: one feature (wide on phones, 2x2 on desktop) and 1x1 tiles, closed by an Instagram
 * tile, so 4 photos leave no empty cell (phone: 2 / 1+1 / 1+tile; desktop: 2x2 + 1+1 / 1+tile).
 * The photos are portraits: never put one in a 2x1 tile, a wide crop cuts the face off.
 */
const spans4 = ["col-span-2 md:row-span-2", "", "", ""];

export default function Gallery({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const g = t.gallery;
  const newTabHint = t.newTab;
  // A short list shows only real photos; a long one keeps the 7-tile grid (empty slots as placeholders).
  const filled = images.gallery.filter((src): src is string => Boolean(src));
  // No photos yet: leave the section out rather than show empty tiles (navLinks drops it too).
  if (filled.length === 0) return null;
  const short = filled.length <= 4;
  const photos = short ? filled : images.gallery;
  const spans = short ? spans4 : spans7;
  return (
    <section id="gallery" className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28">
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={g.eyebrow} title={g.title} lead={g.lead} />
          <Reveal delay={120}>
            <a href={gallery.instagramHref} target="_blank" rel="noopener noreferrer" className={cn(btnGhost, "h-11 px-5 text-[14px]")}>
              {g.more}
              <span className="sr-only">{newTabHint}</span>
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {photos.map((src, i) => (
            <Reveal key={i} delay={(i % 4) * 70} className={cn("relative", spans[i])}>
              <Photo
                src={src}
                alt={g.captions[i] ?? g.photoAlt(i + 1)}
                label={g.captions[i] ?? "Photo"}
                position="top"
                className="rounded-xl"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </Reveal>
          ))}
          {short && (
            <Reveal delay={(photos.length % 4) * 70} className="relative">
              <a
                href={gallery.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex h-full w-full flex-col justify-between rounded-xl bg-ink p-4 text-paper sm:p-5 transition-colors hover:bg-ink/90",
                  focusRing,
                )}
              >
                <span className="flex items-center justify-between">
                  <InstagramIcon className="size-6" />
                  <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="min-w-0">
                  <span className={eyebrowOnDark}>{g.follow}</span>
                  <span className="mt-2 block font-display text-[28px] leading-none sm:text-4xl">Instagram</span>
                  <span className="mt-1.5 block text-[12px] text-paper/60 [overflow-wrap:anywhere]">{site.handle}</span>
                  <span className="sr-only">{newTabHint}</span>
                </span>
              </a>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
