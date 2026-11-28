import Link from "next/link";
import { getCopy, navLinks, pagePath, seller, site, type Lang } from "@/geldi/lib/content";
import { container, focusRing, textLink } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import SocialLinks from "./SocialLinks";

const footerLink = cn("inline-flex min-h-11 items-center rounded-sm transition-colors hover:text-ink", focusRing);

export default function Footer({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const f = t.footer;
  return (
    <footer className="border-t border-ink/10 py-12 sm:py-14">
      <div className={`${container} flex flex-col gap-10 md:flex-row md:items-end md:justify-between`}>
        <div>
          <Link href={pagePath(lang)} className={cn("rounded-sm font-display text-3xl tracking-[0.08em] text-ink", focusRing)}>
            GELDI<span className="text-accent">.</span>ZHARA
          </Link>
          <p className="mt-2 text-[13px] text-ink/60">
            {t.location} · {f.role}
          </p>
          <p className="mt-1 text-[13px] text-ink/60">
            {f.business}{" "}
            <a href={`mailto:${site.businessEmail}`} className={textLink}>
              {site.businessEmail}
            </a>
          </p>
          <SocialLinks lang={lang} className="mt-5" />
        </div>

        <nav aria-label={f.nav} className="flex flex-wrap gap-x-7 gap-y-1 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
          {navLinks(lang).map((l) => (
            <a key={l.href} href={`${pagePath(lang)}${l.href}`} className={footerLink}>
              {l.label}
            </a>
          ))}
          <Link href={pagePath(lang, "/privacy")} className={footerLink}>
            {f.privacy}
          </Link>
          <Link href={pagePath(lang, "/terms")} className={footerLink}>
            {f.terms}
          </Link>
          {seller.legalName && (
            <Link href={pagePath(lang, "/terms#seller")} className={footerLink}>
              {f.legal}
            </Link>
          )}
        </nav>
      </div>

      <div className={`${container} mt-10 flex flex-col gap-2 text-[12px] text-ink/55 sm:flex-row sm:items-center sm:justify-between`}>
        <p>© {site.launchYear} {site.name}. {f.rights}</p>
        <p>
          {f.partOf}{" "}
          <Link href="/" className={textLink}>
            FunFit
          </Link>
          . {f.trademarks}
        </p>
      </div>
    </footer>
  );
}
