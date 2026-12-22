"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, projects } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Work({ repoCount }: { repoCount: number }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("all", () => {
        // Giant outlined heading drifts sideways
        gsap.fromTo(
          ".w-ghost",
          { xPercent: 5 },
          { xPercent: -25, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );

        // Rows rise in
        gsap.utils.toArray<HTMLElement>(".w-row").forEach((row) => {
          gsap.from(row, { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 92%" } });
        });

        // Velocity skew: titles lean into the scroll, then settle
        const skewSet = gsap.quickSetter(".w-title", "skewY", "deg");
        const proxy = { skew: 0 };
        const clamp = gsap.utils.clamp(-10, 10);
        ScrollTrigger.create({
          trigger: ".w-list",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const s = clamp(self.getVelocity() / -250);
            if (Math.abs(s) > Math.abs(proxy.skew)) {
              proxy.skew = s;
              gsap.to(proxy, { skew: 0, duration: 0.8, ease: "power3", overwrite: true, onUpdate: () => skewSet(proxy.skew) });
            }
          },
        });
      });

      // Floating preview follows the pointer on desktop
      mm.add("(hover: hover) and (pointer: fine)", () => {
        gsap.set(preview.current, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
        const xTo = gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" });
        const rTo = gsap.quickTo(preview.current, "rotation", { duration: 0.8, ease: "power3" });
        let lastX = 0;
        const move = (e: PointerEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
          rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root }
  );

  // Event handlers only: refs are read on hover, never during render
  function show(i: number) {
    setActive(i);
    gsap.to(preview.current, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3", overwrite: "auto" });
  }
  function hide() {
    gsap.to(preview.current, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: "power3", overwrite: "auto" });
  }

  const p = projects[active];

  return (
    <section id="work" ref={root} className="relative overflow-hidden bg-paper py-28 md:py-40">
      <div className="relative px-6">
        <span
          className="w-ghost text-outline pointer-events-none absolute -top-8 left-0 whitespace-nowrap font-display text-[30vw] uppercase leading-none [--stroke:#0e0e0e] opacity-[0.08]"
          aria-hidden
        >
          Selected work
        </span>
        <div className="relative flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(4rem,16vw,15rem)] uppercase leading-[0.8]">
            Work<sup className="ml-2 align-top font-mono text-sm tracking-normal text-signal md:text-lg">({String(projects.length).padStart(2, "0")})</sup>
          </h2>
          <p className="mb-2 hidden max-w-xs font-serif text-2xl italic leading-tight md:block">
            Things I&apos;ve designed, trained, built and shipped.
          </p>
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted">(02) — Selected projects</p>
      </div>

      <ul className="w-list mt-16 border-t border-ink" onPointerLeave={hide}>
        {projects.map((proj, i) => (
          <li key={proj.repo} className="w-row border-b border-ink">
            <a
              href={`${profile.github}/${proj.repo}`}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => show(i)}
              className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden px-6 py-6 md:grid-cols-[5rem_1fr_20rem_3rem] md:py-8"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
              <span className="relative font-mono text-xs text-muted transition-colors group-hover:text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="w-title relative inline-block origin-left font-display text-[clamp(2.2rem,7.4vw,7rem)] uppercase leading-[0.9] transition-[translate,color] duration-500 group-hover:translate-x-4 group-hover:text-paper">
                {proj.title}
              </span>
              <span className="relative hidden font-mono text-[11px] uppercase leading-relaxed tracking-wider text-muted transition-colors group-hover:text-paper/70 md:block">
                {proj.tags.join(" / ")}
              </span>
              <span className="relative text-right text-3xl transition-[rotate,color] duration-500 group-hover:-rotate-45 group-hover:text-signal">→</span>
              <p className="relative col-span-full max-w-xl text-muted md:hidden">{proj.blurb}</p>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-12 px-6">
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-ink px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          All {repoCount} repositories ↗
        </a>
      </div>

      {/* Cursor-following preview card */}
      <div
        ref={preview}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[22rem] overflow-hidden rounded-sm bg-ink text-paper shadow-2xl [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ visibility: "hidden" }}
        aria-hidden
      >
        <div className="relative h-40 overflow-hidden" style={{ background: p.accent }}>
          <span className="absolute -bottom-6 -right-2 font-display text-[9rem] leading-none text-ink/25">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-widest text-ink/70">{p.repo}</span>
        </div>
        <div className="p-5">
          <p className="font-display text-2xl uppercase">{p.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-paper/70">{p.blurb}</p>
        </div>
      </div>
    </section>
  );
}
