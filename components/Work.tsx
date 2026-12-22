"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories, profile, projects, type Category } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Filter = "All" | Category;

export default function Work({ repoCount }: { repoCount: number }) {
  const root = useRef<HTMLElement>(null);
  const firstRun = useRef(true);
  const [filter, setFilter] = useState<Filter>("All");

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const counts: Record<Filter, number> = {
    All: projects.length,
    ...(Object.fromEntries(categories.map((c) => [c, projects.filter((p) => p.categories.includes(c)).length])) as Record<Category, number>),
  };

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

        // Rows rise in (re-run on filter change, so the new set animates in)
        gsap.utils.toArray<HTMLElement>(".w-row").forEach((row, i) => {
          gsap.from(row, {
            y: 80,
            opacity: 0,
            duration: 0.9,
            delay: firstRun.current ? 0 : i * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 92%" },
          });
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

      // The list height changed: later sections (pins, sticky cards) must re-measure
      if (!firstRun.current) ScrollTrigger.refresh();
      firstRun.current = false;
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <section id="work" ref={root} className="relative overflow-hidden bg-paper py-28 md:py-40">
      <div className="relative px-6">
        <span
          className="w-ghost text-outline pointer-events-none absolute -top-8 left-0 whitespace-nowrap font-display text-[30vw] uppercase leading-none [--stroke:#141a2e] opacity-[0.08]"
          aria-hidden
        >
          Selected work
        </span>
        <div className="relative flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(4rem,16vw,15rem)] uppercase leading-[0.8]">
            Work<sup className="ml-2 align-top font-sans font-medium text-sm tracking-normal text-signal-deep md:text-lg">({String(projects.length).padStart(2, "0")})</sup>
          </h2>
          <p className="mb-2 hidden max-w-xs font-serif text-2xl italic leading-tight md:block">
            Things I&apos;ve designed, trained, built and shipped.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(02) — Selected projects · open one for the case study</p>
          {/* Category filters */}
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {(["All", ...categories] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 font-sans font-medium text-[11px] uppercase tracking-widest transition-colors ${
                  filter === f ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink"
                }`}
              >
                {f} <span className={filter === f ? "text-signal-light" : "text-muted"}>{counts[f]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="w-list mt-10 border-t border-ink">
        {visible.map((proj) => {
          const n = projects.indexOf(proj) + 1;
          return (
            <li key={proj.slug} className="w-row border-b border-ink">
              <Link
                href={`/work/${proj.slug}`}
                transitionTypes={["nav-forward"]}
                className="group relative grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 overflow-hidden px-6 py-6 focus-visible:outline-offset-[-6px] sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-4 md:grid-cols-[4rem_minmax(0,1fr)_3rem] md:py-8 lg:grid-cols-[5rem_minmax(0,1fr)_20rem_3rem]"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="relative font-sans font-medium text-xs text-muted transition-colors group-hover:text-signal-light group-focus-visible:text-signal-light">
                  {String(n).padStart(2, "0")}
                </span>
                <span className="w-title relative inline-block origin-left break-words font-display text-[clamp(1.75rem,7.4vw,7rem)] uppercase leading-[0.9] transition-[translate,color] duration-500 group-hover:translate-x-4 group-hover:text-paper group-focus-visible:translate-x-4 group-focus-visible:text-paper">
                  {proj.title}
                </span>
                <span className="relative hidden font-sans font-medium text-[11px] uppercase leading-relaxed tracking-wider text-muted transition-colors group-hover:text-paper/70 group-focus-visible:text-paper/70 lg:block">
                  {proj.categories.join(" · ")} · {proj.year}
                  <br />
                  {proj.tags.join(" / ")}
                </span>
                <span className="relative text-right text-3xl transition-[rotate,color] duration-500 group-hover:-rotate-45 group-hover:text-signal-light group-focus-visible:-rotate-45 group-focus-visible:text-signal-light">
                  →
                </span>
                <p className="relative col-span-full max-w-xl text-muted transition-colors group-hover:text-paper/70 lg:hidden">{proj.blurb}</p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 px-6">
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-ink px-6 py-3 font-sans font-medium text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          All {repoCount} repositories ↗
        </a>
      </div>

    </section>
  );
}
