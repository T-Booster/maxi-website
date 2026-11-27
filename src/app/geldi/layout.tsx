import type { Metadata, Viewport } from "next";
import { Bebas_Neue } from "next/font/google";
import { base, plan, site } from "@/geldi/lib/content";

// The root funfit.ai layout owns <html>, <body>, Inter and globals.css. This layout only adds
// Geldi's display face and his page metadata; `.geldi` scopes the reveal and selection styles.
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const title = `${site.name} — ${plan.name} on FunFit`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: base },
  keywords: ["Geldi Zhara", "geldizhara", plan.name, "workout plan", "bodybuilding", "FunFit"],
  openGraph: {
    type: "website",
    siteName: "FunFit",
    title,
    description: site.description,
    url: base,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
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
