import Reveal from "./Reveal";
import { cn } from "@/geldi/lib/cn";
import { eyebrow as eyebrowLight, eyebrowOnDark } from "@/geldi/lib/ui";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  badge?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  badge,
  align = "left",
  tone = "light",
  className,
}: Props) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <div className={cn("flex flex-wrap items-center gap-3", center && "justify-center")}>
        <p className={dark ? eyebrowOnDark : eyebrowLight}>{eyebrow}</p>
        {badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-ink motion-reduce:animate-none" />
            {badge}
          </span>
        )}
      </div>
      <h2
        className={cn(
          "mt-3 font-display text-5xl leading-[0.95] tracking-[0.01em] sm:text-6xl lg:text-7xl",
          dark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 text-[16px] leading-relaxed sm:text-[17px]", dark ? "text-paper/70" : "text-ink/65")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
