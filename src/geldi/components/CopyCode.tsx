"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/geldi/lib/cn";
import { focusRing, focusRingOnDark } from "@/geldi/lib/ui";

type State = "idle" | "copied" | "failed";

export default function CopyCode({
  code,
  tone = "light",
  className,
}: {
  code: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const dark = tone === "dark";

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
            Copied
          </>
        ) : state === "failed" ? (
          <>Select &amp; copy {code}</>
        ) : (
          <>
            <Copy className="size-3.5" />
            Copy code
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? `Code ${code} copied to clipboard` : state === "failed" ? "Copy failed, select the code manually" : ""}
      </span>
    </>
  );
}
