import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CommandMenu from "@/components/CommandMenu";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// One typeface for the whole site: Inter (variable, so every weight comes from one file)
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

// Below-the-fold blocks start hidden for a fade-in; hidden only once JS is confirmed running.
// If the reveal script hasn't started within 2.5 s, everything is shown as normal.
const revealBoot = `(function(d){d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealLive)d.classList.remove('reveal-ready')},2500)})(document.documentElement)`;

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
  themeColor: "#fafaf9",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[100] -translate-y-[200%] rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
        <CommandMenu />
        <RevealObserver />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
