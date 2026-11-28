"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { getCopy, type Lang } from "@/geldi/lib/content";
import { cn } from "@/geldi/lib/cn";
import { focusRing } from "@/geldi/lib/ui";

/** Orange stripe: the accent's one big moment on the page. */
export default function Marquee({ lang }: { lang: Lang }) {
  const t = getCopy(lang).marquee;
  const [paused, setPaused] = useState(false);
  const items = [...t.items, ...t.items];

  return (
    <div className="relative bg-accent text-ink">
      <div className="overflow-hidden py-3.5" aria-hidden>
        <div
          className={cn(
            "flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none",
            paused && "[animation-play-state:paused]",
          )}
        >
          {items.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-10 pr-10 font-display text-[22px] tracking-[0.12em]">
              {t}
              <span className="size-1.5 rounded-full bg-ink" />
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? t.play : t.pause}
        className={cn(
          "absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-ink/85",
          focusRing,
        )}
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
