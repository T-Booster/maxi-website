import Nav from "@/geldi/components/Nav";
import Hero from "@/geldi/components/Hero";
import Stats from "@/geldi/components/Stats";
import Marquee from "@/geldi/components/Marquee";
import PlanSection from "@/geldi/components/PlanSection";
import Journey from "@/geldi/components/Journey";
import Gallery from "@/geldi/components/Gallery";
import Partners from "@/geldi/components/Partners";
import Waitlist from "@/geldi/components/Waitlist";
import Footer from "@/geldi/components/Footer";
import { jsonLd, type Lang } from "@/geldi/lib/content";

/**
 * Geldi's page in one language (/geldi or /geldi/fr). funfit.ai's root layout sets <html lang="en">,
 * so the wrapper carries the page's own language for screen readers, translation and search.
 */
export default function Home({ lang }: { lang: Lang }) {
  return (
    <div lang={lang} className="contents">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c") }}
      />
      <Nav lang={lang} />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero lang={lang} />
        <Stats lang={lang} />
        <Marquee lang={lang} />
        <PlanSection lang={lang} />
        <Journey lang={lang} />
        <Gallery lang={lang} />
        <Partners lang={lang} />
        <Waitlist lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
