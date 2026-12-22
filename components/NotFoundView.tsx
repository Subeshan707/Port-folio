"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function NotFoundView() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".nf-digit", { yPercent: 130, rotate: (i) => (i - 1) * 12, duration: 1.2, stagger: 0.1, ease: "expo.out" });
      gsap.from(".nf-fade", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, delay: 0.6, ease: "power3.out" });

    },
    { scope: root }
  );

  return (
    <main id="main" ref={root} className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-paper px-6 pb-8 pt-28">
      <p className="nf-fade font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(Error) — Page not found</p>

      <h1 className="flex justify-center font-display text-[min(48vw,70svh)] uppercase leading-[0.8]" aria-label="404">
        {["4", "0", "4"].map((d, i) => (
          <span key={i} className="reveal-mask inline-block overflow-hidden" aria-hidden>
            <span className={`nf-digit inline-block ${i === 1 ? "text-signal" : ""}`}>{d}</span>
          </span>
        ))}
      </h1>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="nf-fade max-w-md font-serif text-3xl italic leading-tight">This page wandered off. The work is still here, though.</p>
        <div className="nf-fade flex flex-wrap gap-3 font-sans font-medium text-[11px] uppercase tracking-widest">
          <Link href="/" transitionTypes={["nav-back"]} className="rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-signal hover:text-paper">
            ← Home
          </Link>
          <Link href="/#work" transitionTypes={["nav-back"]} className="rounded-full border border-ink px-6 py-3 transition-colors hover:bg-ink hover:text-paper">
            See the work
          </Link>
        </div>
      </div>
    </main>
  );
}
