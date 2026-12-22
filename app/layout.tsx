import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "lenis/dist/lenis.css";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import CommandMenu from "@/components/CommandMenu";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// Static weights only where the design uses them: smaller font files than full variable axes
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", weight: ["400", "600"], subsets: ["latin"] });
const jet = JetBrains_Mono({ variable: "--font-jet", weight: "400", subsets: ["latin"] });

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.short}` },
  description: profile.tagline,
  applicationName: `${profile.short} Portfolio`,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Subeshan",
    "portfolio",
    "web developer",
    "AI developer",
    "full-stack",
    "Next.js",
    "Flutter",
    "quantum computing",
    "Puducherry",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.short} — Portfolio`,
    title,
    description: profile.tagline,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: profile.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f6fa",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${instrument.variable} ${inter.variable} ${jet.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-[200%] rounded-full bg-signal px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Cursor />
        <Nav />
        <CommandMenu />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
