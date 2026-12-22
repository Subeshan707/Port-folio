"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import { useLocalTime } from "@/lib/motion";
import { profile } from "@/lib/data";
import { OPEN_COMMAND_MENU } from "@/components/CommandMenu";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links: { href: string; label: string; wide?: boolean }[] = [
  { href: "/#work", label: "Work" },
  { href: "/#path", label: "Path", wide: true },
  { href: "/#certs", label: "Certs", wide: true },
  { href: "/notes", label: "Notes", wide: true },
  { href: "/#contact", label: "Contact" },
  ...(profile.resume ? [{ href: profile.resume, label: "Résumé" }] : []),
];

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const time = useLocalTime();
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-paper mix-blend-difference print:hidden">
      <nav aria-label="Primary" className="grid grid-cols-2 items-center px-6 py-5 max-[379px]:px-4 font-mono text-[11px] uppercase tracking-widest md:grid-cols-3">
        <Link href={pathname === "/" ? "/#top" : "/"} transitionTypes={["nav-back"]} className="justify-self-start font-sans text-sm font-semibold normal-case leading-tight tracking-tight max-[379px]:text-[13px]">
          {/* Full name: one line from tablet up, stacked first/last on phones so it never truncates */}
          {profile.name.split(" ").map((part, i) => (
            <span key={i} className="block whitespace-nowrap sm:inline">
              {i > 0 && <span className="hidden sm:inline"> </span>}
              {part}
            </span>
          ))}
        </Link>
        <span className="hidden text-center md:block">
          Puducherry {time && <>— {time} IST</>}
        </span>
        <ul className="flex justify-end gap-3 max-[379px]:gap-2.5 max-[379px]:tracking-wider sm:gap-5">
          {links.map((l) => (
            <li key={l.href} className={l.wide ? "hidden sm:block" : undefined}>
              <Link
                href={l.href}
                transitionTypes={[l.href.startsWith("/#") ? "nav-back" : "nav-forward"]}
                className="group relative"
                aria-current={pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href + "/")) ? "page" : undefined}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </Link>
            </li>
          ))}
          <li className="hidden lg:block">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
              className="rounded border border-current px-1.5 py-px uppercase leading-tight opacity-80 transition-opacity hover:opacity-100"
              aria-label="Open quick menu (Ctrl+K)"
              title="Quick menu (Ctrl+K)"
            >
              ⌘K
            </button>
          </li>
        </ul>
      </nav>
      <div ref={bar} className="h-px origin-left scale-x-0 bg-paper" />
    </header>
  );
}
