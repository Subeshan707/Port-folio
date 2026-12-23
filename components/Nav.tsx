"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";
import { cvPdf } from "@/components/PrintButton";

const DownloadIcon = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
  </svg>
);

type NavLink = { href: string; label: string; section: string };

const links: NavLink[] = [
  { href: "/#about", label: "About", section: "about" },
  { href: "/#work", label: "Work", section: "work" },
  { href: "/#path", label: "Experience", section: "path" },
  { href: "/#certs", label: "Certifications", section: "certs" },
  { href: "/notes", label: "Notes", section: "notes" },
  { href: "/#contact", label: "Contact", section: "contact" },
];

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2);

/** Minimal header: monogram and name on the left, section links centred, resume view + PDF download on the right. */
export default function Nav() {
  const pathname = usePathname();
  const [spy, setSpy] = useState<string | null>(null);
  // The menu belongs to the page it was opened on, so any navigation closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [hidden, setHidden] = useState(false);

  const active =
    pathname === "/" ? spy : pathname.startsWith("/notes") ? "/notes" : pathname.startsWith("/work") ? "/#work" : null;

  // Home page: mark the link for the section in the middle of the screen
  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSpy(links.find((l) => l.section === e.target.id)?.href ?? null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const id of ["top", "about", "work", "activity", "skills", "path", "certs", "notes", "contact"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  // Slide away while scrolling down; any small scroll up brings it straight back
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (y < 80) setHidden(false);
      else if (delta > 4) setHidden(true);
      else if (delta < -2) setHidden(false);
      if (Math.abs(delta) > 2) last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkProps = (l: NavLink) => ({
    href: l.href,
    transitionTypes: [l.href.startsWith("/#") ? "nav-back" : "nav-forward"],
    "aria-current": active === l.href ? (l.href.startsWith("/#") ? ("true" as const) : ("page" as const)) : undefined,
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-md transition-transform duration-300 ease-out print:hidden ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav aria-label="Primary" className="grid h-16 grid-cols-[1fr_auto] items-center gap-6 px-6 xl:grid-cols-[1fr_auto_1fr]">
        {/* Monogram + name */}
        <Link
          href={pathname === "/" ? "/#top" : "/"}
          transitionTypes={["nav-back"]}
          className="flex min-w-0 items-center gap-3 justify-self-start"
        >
          <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-ink font-sans text-[13px] font-semibold tracking-tight text-paper">
            {initials}
          </span>
          <span className="font-sans text-[15px] font-semibold leading-tight tracking-tight text-ink">
            {/* One line normally; first/last stacked on very narrow phones so it never truncates */}
            {profile.name.split(" ").map((part, i) => (
              <span key={i} className="whitespace-nowrap max-[379px]:block">
                {i > 0 && <span className="max-[379px]:hidden"> </span>}
                {part}
              </span>
            ))}
            <span className="sr-only">, home</span>
          </span>
        </Link>

        {/* Section links */}
        <ul className="hidden items-center gap-8 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                {...linkProps(l)}
                className={`relative py-2 font-sans text-sm font-medium transition-colors ${
                  active === l.href ? "text-ink" : "text-ink/60 hover:text-ink"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-[3px] h-[2px] rounded-full bg-signal transition-opacity ${active === l.href ? "opacity-100" : "opacity-0"}`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: résumé (desktop) / menu (phones and tablets) */}
        <div className="flex items-center justify-self-end">
          {profile.resume && (
            <Link
              href={profile.resume}
              transitionTypes={["nav-forward"]}
              className="hidden rounded-md border border-ink/15 px-4 py-2 font-sans text-sm font-medium text-ink transition-colors hover:border-ink/40 xl:inline-flex"
            >
              Resume
            </Link>
          )}
          <a
            href={cvPdf}
            download="Subeshan_Cobalakirouchenin_CV.pdf"
            aria-label="Download resume (PDF)"
            className="ml-2 hidden items-center gap-2 rounded-md bg-ink px-4 py-2 font-sans text-sm font-medium text-paper transition-colors hover:bg-signal-deep xl:inline-flex"
          >
            <DownloadIcon />
            Download
          </a>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-md text-ink transition-colors hover:bg-ink/5 xl:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-200 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1/2 h-[1.5px] w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-200 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Phone / tablet menu */}
      <div id="nav-menu" hidden={!open} className="border-t border-ink/10 bg-paper xl:hidden">
        <ul className="px-6 py-2">
          {links.map((l) => (
            <li key={l.href} className="border-b border-ink/5 last:border-0">
              <Link
                {...linkProps(l)}
                onClick={() => setOpenOn(null)}
                className={`block py-3.5 font-sans text-base font-medium ${active === l.href ? "text-ink" : "text-ink/70"}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="grid grid-cols-2 gap-3 py-3">
            {profile.resume && (
              <Link
                href={profile.resume}
                transitionTypes={["nav-forward"]}
                onClick={() => setOpenOn(null)}
                className="flex justify-center rounded-md border border-ink/15 px-4 py-3 font-sans text-sm font-medium text-ink"
              >
                Resume
              </Link>
            )}
            <a
              href={cvPdf}
              download="Subeshan_Cobalakirouchenin_CV.pdf"
              aria-label="Download resume (PDF)"
              onClick={() => setOpenOn(null)}
              className={`flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-3 font-sans text-sm font-medium text-paper ${profile.resume ? "" : "col-span-2"}`}
            >
              <DownloadIcon />
              Download
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
