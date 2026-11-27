"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { waitlist, withBase } from "@/geldi/lib/content";
import { btnAccent, container, eyebrowOnDark } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import Reveal from "./Reveal";

type State = "idle" | "loading" | "done" | "error";

const input =
  "h-12 w-full rounded-full border border-transparent bg-paper px-5 text-[15px] text-ink placeholder:text-ink/50 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/60";

const fallbackMessage = (status: number) => {
  if (status === 429) return "Too many tries. Give it a minute.";
  if (status === 413) return "That's too much text. Keep it short.";
  return "Something went wrong. Try again in a moment.";
};

/** Black band: the closing banner. */
export default function Waitlist() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);
  const mountedAt = useRef<number | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Used by the API's timing check (submits under 1.5s after mount are treated as bots).
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (state === "done") statusRef.current?.focus();
  }, [state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("loading");
    setError(null);
    try {
      const res = await fetch(withBase("/api/waitlist"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          website: fd.get("website"), // honeypot
          elapsedMs: mountedAt.current ? Date.now() - mountedAt.current : undefined,
        }),
        signal: AbortSignal.timeout(12_000),
      });
      let data: { ok?: boolean; error?: string } = {};
      if (res.headers.get("content-type")?.includes("application/json")) {
        data = await res.json().catch(() => ({}));
      }
      if (!res.ok || !data.ok) throw new Error(data.error ?? fallbackMessage(res.status));
      setState("done");
      form.reset();
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error && err.name !== "TimeoutError" && err.name !== "AbortError"
          ? err.message
          : "That took too long. Check your connection and try again.",
      );
    }
  }

  return (
    <section id="waitlist" className="scroll-mt-20 bg-ink py-20 text-paper sm:py-28">
      <div className={container}>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className={cn(eyebrowOnDark, "justify-center")}>{waitlist.eyebrow}</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] sm:text-6xl">{waitlist.title}</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-paper/70">{waitlist.sub}</p>

            {/* Persistent live region: exists before its content changes, so it is announced. */}
            <div
              ref={statusRef}
              role="status"
              aria-live="polite"
              tabIndex={-1}
              className={cn(
                "mx-auto mt-8 outline-none",
                state === "done"
                  ? "inline-flex items-center gap-3 rounded-full bg-paper px-5 py-3 text-[15px] font-semibold text-ink"
                  : "sr-only",
              )}
            >
              {state === "done" && (
                <>
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-accent text-ink">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  You&apos;re on the list. Watch your inbox.
                </>
              )}
            </div>

            {state !== "done" && (
              <form
                onSubmit={onSubmit}
                aria-busy={state === "loading"}
                aria-describedby="waitlist-note"
                className="relative mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <label className="sr-only" htmlFor="wl-name">
                  Your name
                </label>
                <input id="wl-name" name="name" placeholder="Your name" autoComplete="given-name" maxLength={80} className={input} />
                <label className="sr-only" htmlFor="wl-email">
                  Your email
                </label>
                <input
                  id="wl-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Your email"
                  autoComplete="email"
                  maxLength={254}
                  className={input}
                />
                {/* Honeypot: hidden from humans and assistive tech, bots fill it */}
                <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
                  <label htmlFor="wl-website">Website</label>
                  <input id="wl-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <button type="submit" disabled={state === "loading"} className={cn(btnAccent, "h-12 shrink-0 px-6 text-[15px] disabled:opacity-70")}>
                  {state === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span className="sr-only">Sending</span>
                    </>
                  ) : (
                    <>
                      Get on the list
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {state === "error" && error && (
              <p role="alert" className="mt-3 text-[13px] text-accent">
                {error}
              </p>
            )}
            <p id="waitlist-note" className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/55">
              No spam — only drops worth your time · 13+ to join
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
