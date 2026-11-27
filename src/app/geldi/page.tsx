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
import { jsonLd } from "@/geldi/lib/content";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <Stats />
        <Marquee />
        <PlanSection />
        <Journey />
        <Gallery />
        <Partners />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
