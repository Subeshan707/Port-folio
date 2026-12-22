"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#path", label: "Experience" },
  { href: "/notes", label: "Notes" },
  { href: "/#contact", label: "Contact" },
];

const direction = (href: string) => [href.startsWith("/#") ? "nav-back" : "nav-forward"];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the phone menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => href === "/notes" && pathname.startsWith("/notes");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur print:hidden">
      <nav aria-label="Primary" className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          onClick={() => setOpen(false)}
          className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-ink max-[359px]:text-sm"
        >
          {profile.name}
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6 text-sm font-medium text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  transitionTypes={direction(l.href)}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="transition-colors hover:text-ink aria-[current=page]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/resume"
            transitionTypes={["nav-forward"]}
            className="rounded-lg border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
          >
            Résumé
          </Link>
        </div>

        {/* Phone */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {[...links, { href: "/resume", label: "Résumé" }].map((l) => (
              <li key={l.href} className="border-b border-line last:border-0">
                <Link href={l.href} transitionTypes={direction(l.href)} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
