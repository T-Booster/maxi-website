import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCopy, pagePath, type Lang } from "@/geldi/lib/content";
import { container, focusRing } from "@/geldi/lib/ui";
import { cn } from "@/geldi/lib/cn";
import Footer from "./Footer";

export default function LegalPage({
  lang,
  title,
  children,
}: {
  lang: Lang;
  title: string;
  children: React.ReactNode;
}) {
  const t = getCopy(lang).legal;
  return (
    <div lang={lang} className="contents">
      <main className="pb-20 pt-10 sm:pt-14">
        <div className={`${container} max-w-3xl`}>
          <Link
            href={pagePath(lang)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-sm text-[12px] font-bold uppercase tracking-[0.2em] text-ink/55 transition-colors hover:text-ink",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" />
            {t.back}
          </Link>
          <h1 className="mt-8 font-display text-6xl leading-none text-ink sm:text-7xl">{title}</h1>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t.updated(t.date)}</p>
          <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-ink/75 [&_a]:rounded-sm [&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-accent [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ink">
            {children}
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
