"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/geldi/lib/cn";
import { focusRing, focusRingOnDark } from "@/geldi/lib/ui";
import { getCopy, type Lang } from "@/geldi/lib/content";

type State = "idle" | "copied" | "failed";

export default function CopyCode({
  code,
  lang,
  tone = "light",
  className,
}: {
  code: string;
  lang: Lang;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const dark = tone === "dark";
  const t = getCopy(lang).copyCode;

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-200 active:scale-[0.97]",
          dark
            ? cn("border-paper/25 text-paper/85 hover:border-paper hover:text-paper", focusRingOnDark)
            : cn("border-ink/15 text-ink/70 hover:border-ink hover:text-ink", focusRing),
          className,
        )}
      >
        {state === "copied" ? (
          <>
            <Check className="size-3.5 text-accent" />
            {t.copied}
          </>
        ) : state === "failed" ? (
          <>{t.selectAndCopy(code)}</>
        ) : (
          <>
            <Copy className="size-3.5" />
            {t.copy}
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? t.copiedStatus(code) : state === "failed" ? t.failedStatus : ""}
      </span>
    </>
  );
}
