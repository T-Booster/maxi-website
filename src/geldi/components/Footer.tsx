import Link from "next/link";
import { navLinks, seller, site, withBase } from "@/geldi/lib/content";
import { container, focusRing, textLink } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import SocialLinks from "./SocialLinks";

const footerLink = cn("inline-flex min-h-11 items-center rounded-sm transition-colors hover:text-ink", focusRing);

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 py-12 sm:py-14">
      <div className={`${container} flex flex-col gap-10 md:flex-row md:items-end md:justify-between`}>
        <div>
          <a href="#top" className={cn("rounded-sm font-display text-3xl tracking-[0.08em] text-ink", focusRing)}>
            ERIC<span className="text-accent">.</span>ENGLISH
          </a>
          <p className="mt-2 text-[13px] text-ink/60">
            {site.location} · YoungLA athlete · FunFit co-founder
          </p>
          <p className="mt-1 text-[13px] text-ink/60">
            Business inquiries:{" "}
            <a href={`mailto:${site.businessEmail}`} className={textLink}>
              {site.businessEmail}
            </a>
          </p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
          {navLinks.map((l) => (
            <a key={l.href} href={withBase(l.href)} className={footerLink}>
              {l.label}
            </a>
          ))}
          <Link href={withBase("/privacy")} className={footerLink}>
            Privacy
          </Link>
          <Link href={withBase("/terms")} className={footerLink}>
            Terms
          </Link>
          {seller.legalName && (
            <Link href={withBase("/terms#seller")} className={footerLink}>
              Legal notice
            </Link>
          )}
        </nav>
      </div>

      <div className={`${container} mt-10 flex flex-col gap-2 text-[12px] text-ink/55 sm:flex-row sm:items-center sm:justify-between`}>
        <p>© {site.launchYear} {site.name}. All rights reserved.</p>
        <p>YoungLA, Prozis and FunFit are trademarks of their respective owners.</p>
      </div>
    </footer>
  );
}
