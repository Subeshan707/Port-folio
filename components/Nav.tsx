"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLocalTime } from "@/lib/motion";
import { profile } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links = [
  { href: "#work", label: "Work" },
  { href: "#path", label: "Path" },
  { href: "#certs", label: "Certs" },
  { href: "#contact", label: "Contact" },
  ...(profile.resume ? [{ href: profile.resume, label: "Résumé" }] : []),
];

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const time = useLocalTime();

  useGSAP(() => {
    gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-paper mix-blend-difference">
      <nav className="grid grid-cols-2 items-center px-6 py-5 font-mono text-[11px] uppercase tracking-widest md:grid-cols-3">
        <a href="#top" className="font-sans text-sm font-semibold normal-case tracking-tight">
          Subeshan C.
        </a>
        <span className="hidden text-center md:block">
          Puducherry {time && <>— {time} IST</>}
        </span>
        <ul className="flex justify-end gap-3 sm:gap-5">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative"
                {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div ref={bar} className="h-px origin-left scale-x-0 bg-paper" />
    </header>
  );
}
