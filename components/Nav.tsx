"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";
import { OPEN_COMMAND_MENU } from "@/components/CommandMenu";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type NavLink = { href: string; label: string; section?: string };

const links: NavLink[] = [
  { href: "/#about", label: "About", section: "about" },
  { href: "/#work", label: "Work", section: "work" },
  { href: "/#path", label: "Path", section: "path" },
  { href: "/#certs", label: "Certs", section: "certs" },
  { href: "/notes", label: "Notes", section: "notes" },
  { href: "/#contact", label: "Contact", section: "contact" },
];

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2);

/**
 * Floating glass pill: monogram + name, section links with a highlight that slides to the
 * section in view, availability, quick-menu and résumé buttons, and a scroll-progress line.
 * Tucks away while scrolling down, comes back on scroll up.
 */
export default function Nav() {
  const pathname = usePathname();
  const bar = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [spy, setSpy] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The menu is open for the page it was opened on, so any navigation closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((typeof v === "function" ? v(open) : v) ? pathname : null);

  // Current link: the section in the middle of the screen on the home page, else the route
  const active =
    pathname === "/" ? spy : pathname.startsWith("/notes") ? "/notes" : pathname.startsWith("/work") ? "/#work" : null;

  // Scroll progress line
  useGSAP(
    () => {
      gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  // Scroll-spy on the home page
  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          setSpy(links.find((l) => l.section === id)?.href ?? null);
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

  // Slide the highlight under the current link
  useLayoutEffect(() => {
    const place = () => {
      const el = active ? list.current?.querySelector<HTMLElement>(`[data-href="${active}"]`) : null;
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Hide while scrolling down, show on scroll up; compact once past the top
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 200);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const show = !hidden || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-3 transition-[transform,padding] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:px-5 print:hidden ${
        scrolled ? "pt-3" : "pt-4 sm:pt-5"
      } ${show ? "translate-y-0" : "-translate-y-[130%]"}`}
    >
      <div className="relative w-full max-w-6xl">
        <nav
          aria-label="Primary"
          className="relative flex items-center gap-3 overflow-hidden rounded-full border border-ink/10 bg-paper/90 py-2 pl-2 pr-2 shadow-[0_10px_40px_-18px_rgba(20,26,46,.45)] backdrop-blur-xl backdrop-saturate-150 sm:gap-4"
        >
          {/* Monogram + name */}
          <Link
            href={pathname === "/" ? "/#top" : "/"}
            transitionTypes={["nav-back"]}
            className="group flex min-w-0 shrink-0 items-center gap-2.5"
            aria-label={`${profile.name}, home`}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-[15px] tracking-wide text-paper transition-colors group-hover:bg-signal">
              {initials}
            </span>
            <span className="pr-1 text-[13px] font-semibold leading-tight tracking-tight text-ink sm:text-sm">
              {/* One line normally; first/last stacked on very narrow phones so it never truncates */}
              {profile.name.split(" ").map((part, i) => (
                <span key={i} className="whitespace-nowrap max-[379px]:block">
                  {i > 0 && <span className="max-[379px]:hidden"> </span>}
                  {part}
                </span>
              ))}
            </span>
          </Link>

          {/* Section links with sliding highlight */}
          <ul ref={list} className="relative mx-auto hidden items-center lg:flex">
            {pill && (
              <span
                aria-hidden
                className="absolute inset-y-0 rounded-full bg-ink transition-[left,width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {links.map((l) => {
              const current = active === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-href={l.href}
                    transitionTypes={[l.href.startsWith("/#") ? "nav-back" : "nav-forward"]}
                    aria-current={current ? (l.href.startsWith("/#") ? "true" : "page") : undefined}
                    className={`relative block rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 ${
                      current ? "text-paper" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            {profile.availability && (
              <span className="hidden items-center gap-2 rounded-full border border-ink/10 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-ink/70 xl:flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available
              </span>
            )}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
              className="hidden h-9 items-center rounded-full border border-ink/15 px-3 font-mono text-[11px] text-ink/70 transition-colors hover:border-ink hover:text-ink md:flex"
              aria-label="Open quick menu (Ctrl+K)"
              title="Quick menu (Ctrl+K)"
            >
              ⌘K
            </button>
            {profile.resume && (
              <Link
                href={profile.resume}
                transitionTypes={["nav-forward"]}
                className="hidden h-9 items-center gap-1.5 rounded-full bg-signal px-4 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors hover:bg-signal-deep sm:flex"
              >
                Résumé <span aria-hidden>↗</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="nav-menu"
              className="flex h-9 items-center gap-2 rounded-full bg-ink px-4 font-mono text-[11px] uppercase tracking-widest text-paper lg:hidden"
            >
              <span className="relative block h-2.5 w-3.5" aria-hidden>
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>

          {/* Scroll progress */}
          <span ref={bar} aria-hidden className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-signal" />
        </nav>

        {/* Phone / tablet menu */}
        <div
          id="nav-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-ink/10 bg-paper/95 p-2 shadow-[0_20px_60px_-20px_rgba(20,26,46,.5)] backdrop-blur-xl lg:hidden"
        >
          <ul>
            {links.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  transitionTypes={[l.href.startsWith("/#") ? "nav-back" : "nav-forward"]}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ink/5 ${active === l.href ? "bg-ink/5" : ""}`}
                >
                  <span className="font-display text-3xl uppercase leading-none text-ink">{l.label}</span>
                  <span className="font-mono text-[11px] text-ink/50">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          {profile.resume && (
            <Link
              href={profile.resume}
              transitionTypes={["nav-forward"]}
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-signal px-4 py-3.5 font-mono text-xs uppercase tracking-widest text-paper"
            >
              Résumé <span aria-hidden>↗</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
