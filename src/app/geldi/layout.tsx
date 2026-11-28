import type { Metadata, Viewport } from "next";
import { Bebas_Neue } from "next/font/google";
import { getCopy, site } from "@/geldi/lib/content";

// The root funfit.ai layout owns <html>, <body>, Inter and globals.css. This layout only adds
// Geldi's display face and default metadata; each page (English /geldi, French /geldi/fr) sets
// its own title, description and hreflang links. `.geldi` scopes the reveal and selection styles.
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-bebas",
  display: "swap",
});

const en = getCopy("en");

export const metadata: Metadata = {
  title: { default: en.meta.title, template: `%s — ${site.name}` },
  description: en.meta.description,
  openGraph: { type: "website", siteName: "FunFit" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function GeldiLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`geldi ${bebas.variable} flex min-h-screen flex-col bg-paper font-sans text-ink`}>{children}</div>
  );
}
