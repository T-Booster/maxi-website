"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { getCopy, pagePath, withBase, type Lang } from "@/geldi/lib/content";
import { btnAccent, btnPrimary, focusRing, focusRingOnDark } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";

type Props = {
  lang: Lang;
  label: string;
  /** "light" = black button on white, "dark" = orange button on a black band. */
  tone?: "light" | "dark";
  className?: string;
  /** "bundle" = the plan + 1 year of FunFit Premium. Default: the plan alone. */
  product?: "plan" | "bundle";
  /** Tick-box wording; must match what the checkout route saves for that product. */
  waiver?: string;
};

const noop = () => () => {};
/**
 * Set by the checkout route when a no-JavaScript checkout attempt failed:
 * /?checkout=unavailable, or /?checkout=consent when the tick box was missing.
 */
const readCheckoutParam = () => new URLSearchParams(window.location.search).get("checkout");

/**
 * Sends the visitor to Stripe Checkout. Works without JavaScript (plain form post → 303 to Stripe);
 * with JavaScript it shows a loading state and inline errors instead. The required tick box is the
 * buyer's express request for immediate delivery (EU 14-day right to cancel); the route checks it too.
 */
export default function BuyButton({ lang, label, tone = "light", className, product = "plan", waiver }: Props) {
  const t = getCopy(lang);
  const UNAVAILABLE = t.buy.unavailable;
  const CONSENT_NEEDED = t.buy.consentNeeded;
  const tickBox = waiver ?? t.plan.withdrawalWaiver;
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const returnedWith = useSyncExternalStore(noop, readCheckoutParam, () => null);

  // Coming back from Stripe with the browser's back button restores this page from cache; reset it.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setState("idle");
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;
    const body = new FormData(e.currentTarget);
    setState("loading");
    setError(null);
    try {
      const res = await fetch(withBase("/api/checkout"), {
        method: "POST",
        headers: { accept: "application/json" },
        body,
        signal: AbortSignal.timeout(20_000),
      });
      let data: { ok?: boolean; url?: string; error?: string } = {};
      if (res.headers.get("content-type")?.includes("application/json")) {
        data = await res.json().catch(() => ({}));
      }
      if (!res.ok || !data.url) throw new Error(data.error ?? UNAVAILABLE);
      window.location.assign(data.url);
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error && err.name !== "TimeoutError" && err.name !== "AbortError"
          ? err.message
          : t.buy.timeout,
      );
    }
  }

  const loading = state === "loading";
  const returnedMessage = returnedWith === "consent" ? CONSENT_NEEDED : returnedWith === "unavailable" ? UNAVAILABLE : null;
  const message = state === "error" ? error : state === "idle" ? returnedMessage : null;
  const dark = tone === "dark";

  return (
    <form action={withBase("/api/checkout")} method="post" onSubmit={onSubmit} className={cn("w-full", className)}>
      <input type="hidden" name="product" value={product} />
      {/* The checkout route answers, and sends the buyer back, in this language */}
      <input type="hidden" name="lang" value={lang} />
      <label
        className={cn(
          "mb-4 flex cursor-pointer items-start gap-3 text-left text-[13px] leading-snug",
          dark ? "text-paper/75" : "text-ink/70",
        )}
      >
        <input
          type="checkbox"
          name="consent"
          value="withdrawal-waiver"
          required
          className={cn(
            "mt-px size-[18px] shrink-0 cursor-pointer rounded-sm",
            dark ? cn("accent-accent", focusRingOnDark) : cn("accent-ink", focusRing),
          )}
        />
        <span>
          {tickBox}{" "}
          <Link
            href={pagePath(lang, "/terms")}
            target="_blank"
            rel="noopener"
            className={cn(
              "rounded-sm underline underline-offset-4 transition-colors",
              dark ? cn("text-paper decoration-paper/40 hover:decoration-accent", focusRingOnDark) : cn("text-ink decoration-ink/30 hover:decoration-accent", focusRing),
            )}
          >
            {t.buy.terms}
            <span className="sr-only">{t.newTab}</span>
          </Link>
        </span>
      </label>
      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className={cn(
          dark ?btnAccent : btnPrimary,
          "group min-h-14 w-full whitespace-normal px-6 py-3 text-center text-[16px] disabled:opacity-80",
        )}
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t.buy.opening}
          </>
        ) : (
          <>
            {label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      {message && (
        <p
          role="alert"
          className={cn(
            "mt-3 rounded-lg border px-3 py-2 text-[13px]",
            dark ?"border-paper/25 text-paper" : "border-accent bg-accent/10 text-ink",
          )}
        >
          {message}
        </p>
      )}
    </form>
  );
}
