"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/geldi/lib/content";
import { cn } from "@/geldi/lib/cn";
import { btnPrimary, focusRing } from "@/geldi/lib/ui";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-paper transition-colors duration-300",
        scrolled || open ? "border-ink/10" : "border-transparent",
      )}
    >
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className={cn("rounded-sm font-display text-[26px] tracking-[0.08em] text-ink", focusRing)}
          aria-label="Eric English, back to top"
        >
          ERIC<span className="text-accent">.</span>ENGLISH
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "inline-flex min-h-11 items-center rounded-sm text-[12px] font-bold uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink",
                focusRing,
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#plan" className={cn(btnPrimary, "max-md:hidden h-11 px-5 text-[13px]")}>
          Get The Blueprint
          <ArrowUpRight className="size-4" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink md:hidden",
            focusRing,
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div id="mobile-nav" className={cn("md:hidden", open ? "block" : "hidden", "border-t border-ink/10 bg-paper")}>
        <nav className="mx-auto flex w-full max-w-6xl flex-col px-5 py-4" aria-label="Mobile">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className={cn(
                "flex h-14 items-center justify-between border-b border-ink/10 font-display text-3xl tracking-[0.06em] text-ink last:border-b-0",
                focusRing,
              )}
            >
              {l.label}
              <ArrowUpRight className="size-5 text-ink/40" />
            </a>
          ))}
          <a href="#plan" onClick={close} className={cn(btnPrimary, "mt-4 h-12 w-full")}>
            Get The Blueprint
          </a>
        </nav>
      </div>
    </header>
  );
}
