import { cn } from "./cn";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const eyebrowBase = "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]";
/** Small orange label on white. */
export const eyebrow = `${eyebrowBase} text-accent-ink`;
/** Small orange label on a black surface. */
export const eyebrowOnDark = `${eyebrowBase} text-accent`;

/** Shared keyboard focus ring for plain links and controls. */
export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export const focusRingOnDark =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export const btnBase = cn(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 active:scale-[0.98]",
);

/** Black on white: the default call to action. */
export const btnPrimary = cn(btnBase, "bg-ink text-paper hover:bg-ink/85", focusRing);

/** Outlined on white. */
export const btnGhost = cn(
  btnBase,
  "border border-ink/15 bg-paper text-ink hover:border-ink hover:bg-ink/[0.04]",
  focusRing,
);

/** Orange with ink text (6.4:1). Used once per dark band so the accent stays rare. */
export const btnAccent = cn(btnBase, "bg-accent text-ink hover:bg-accent-600", focusRingOnDark);

/** White on a black surface. */
export const btnLight = cn(btnBase, "bg-paper text-ink hover:bg-paper/90", focusRingOnDark);

/** Outlined on a black surface. */
export const btnGhostOnDark = cn(
  btnBase,
  "border border-paper/20 bg-transparent text-paper hover:border-paper hover:bg-paper/10",
  focusRingOnDark,
);

/** Inline text link: underlined by default so it is not distinguished by colour alone. */
export const textLink = cn(
  "rounded-sm text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-accent",
  focusRing,
);

/** Visually hidden hint appended to links that open a new tab. */
export const newTabHint = " (opens in new tab)";
