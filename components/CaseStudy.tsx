"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, projectImage, type Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = { project: Project; index: number; total: number; next: Project };

export default function CaseStudy({ project: p, index, total, next }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const pad = (n: number) => String(n).padStart(2, "0");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        // Title words rise in on load, then drift apart at different depths as you scroll
        gsap.from(".cs-word", { yPercent: 130, duration: 1.1, stagger: 0.07, ease: "expo.out", delay: 0.1 });
        gsap.from(".cs-fade", { opacity: 0, y: 20, duration: 0.9, stagger: 0.08, delay: 0.5, ease: "power3.out" });
        gsap.utils.toArray<HTMLElement>(".cs-word-wrap").forEach((w, i) => {
          gsap.to(w, {
            yPercent: -(30 + (i % 3) * 25),
            ease: "none",
            scrollTrigger: { trigger: ".cs-hero", start: "top top", end: "bottom top", scrub: true },
          });
        });

        // Image: frame opens up while the picture slides inside it
        gsap.fromTo(
          ".cs-frame",
          { clipPath: "inset(12% 8% 12% 8%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".cs-frame", start: "top bottom", end: "top 25%", scrub: true } }
        );
        gsap.fromTo(
          ".cs-img",
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".cs-frame", start: "top bottom", end: "bottom top", scrub: true } }
        );

        // Results rise one after another
        gsap.from(".cs-result", { y: 80, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".cs-results", start: "top 80%" } });

        // Outlined question mark floats against the scroll behind the problem
        gsap.fromTo(
          ".cs-q",
          { yPercent: 30, rotate: -8 },
          { yPercent: -30, rotate: 8, ease: "none", scrollTrigger: { trigger: ".cs-problem", start: "top bottom", end: "bottom top", scrub: true } }
        );

        // Approach: the line draws itself and each step slides in
        gsap.fromTo(
          ".cs-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".cs-steps", start: "top 75%", end: "bottom 60%", scrub: true } }
        );
        gsap.utils.toArray<HTMLElement>(".cs-step").forEach((s) => {
          gsap.from(s, { x: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 85%" } });
        });

        gsap.from(".cs-chip", { y: 30, opacity: 0, stagger: 0.05, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ".cs-features", start: "top 80%" } });

        // Next-project title rises into place as the footer comes in
        gsap.fromTo(
          ".cs-next-title",
          { y: 80 },
          { y: 0, ease: "none", scrollTrigger: { trigger: ".cs-next", start: "top bottom", end: "bottom bottom", scrub: true } }
        );
      });
    },
    { scope: root, dependencies: [p.slug], revertOnUpdate: true }
  );

  return (
    <div ref={root}>
      <main id="main">
        {/* Hero */}
        <section className="cs-hero relative overflow-hidden bg-paper px-6 pb-20 pt-28 md:pb-28 md:pt-36">
          <div className="cs-fade flex flex-wrap items-center justify-between gap-4 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
            <Link href="/#work" transitionTypes={["nav-back"]} className="transition-colors hover:text-ink">
              ← All work
            </Link>
            <span>
              Case study {pad(index + 1)} / {pad(total)} · {p.year} · {p.categories.join(" · ")}
            </span>
          </div>

          <h1 aria-label={p.title} className="mt-14 font-display text-[clamp(3.25rem,11vw,11rem)] uppercase leading-[0.88]">
            {p.title.split(" ").map((w, i) => (
              <span key={i} aria-hidden className="cs-word-wrap mr-[0.18em] reveal-mask inline-block overflow-hidden align-bottom">
                <span className="cs-word inline-block" style={i === 0 ? { color: p.accent } : undefined}>
                  {w}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <p className="cs-fade font-serif text-2xl italic leading-snug md:col-span-7 md:text-3xl">{p.blurb}</p>
            <div className="cs-fade flex flex-col gap-4 md:col-span-4 md:col-start-9">
              {p.context && <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-signal-deep">{p.context}</p>}
              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-ink/30 px-3 py-1 font-sans font-medium text-[11px] uppercase tracking-wider">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`${profile.github}/${p.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-5 py-3 font-sans font-medium text-[11px] uppercase tracking-widest text-paper transition-transform hover:scale-105"
                >
                  View code ↗
                </a>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-ink px-5 py-3 font-sans font-medium text-[11px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
                  >
                    Live demo ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Image */}
        <section className="bg-paper px-6 pb-24">
          <figure>
            <div className="cs-frame relative aspect-[1200/630] overflow-hidden" style={{ background: p.accent }}>
              <Image
                src={projectImage(p)}
                alt={p.imageAlt ?? `${p.title} cover`}
                fill
                priority
                sizes="100vw"
                unoptimized={!p.image}
                className={`cs-img scale-[1.14] ${p.image ? "object-contain object-center" : "object-cover"}`}
              />
            </div>
            <figcaption className="mt-3 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
              {p.image ? p.imageAlt : "Project cover"}
            </figcaption>
          </figure>
        </section>

        {/* Overview + results */}
        <section className="bg-ink px-6 py-24 text-paper md:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50 md:col-span-3">(01) — Overview</p>
            <p className="text-2xl leading-relaxed text-paper/85 md:col-span-8 md:text-3xl">{p.overview}</p>
          </div>
          <ul className="cs-results mt-20 grid gap-10 border-t border-paper/15 pt-12 sm:grid-cols-3">
            {p.results.map((r) => (
              <li key={r.label} className="cs-result">
                <p className="font-display text-[clamp(3rem,7vw,6.5rem)] uppercase leading-none" style={{ color: p.accent }}>
                  {r.value}
                </p>
                <p className="mt-3 text-sm uppercase tracking-wider text-paper/60">{r.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Problem */}
        <section className="cs-problem relative overflow-hidden bg-paper px-6 py-28 md:py-40">
          <span
            className="cs-q text-outline pointer-events-none absolute -right-10 top-0 font-display text-[60vw] leading-none opacity-15 [--stroke:#141a2e] md:text-[40vw]"
            aria-hidden
          >
            ?
          </span>
          <p className="relative font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(02) — The problem</p>
          <p className="relative mt-8 max-w-5xl font-serif text-[clamp(2rem,4.6vw,4.5rem)] italic leading-[1.1]">{p.problem}</p>
        </section>

        {/* Approach */}
        <section className="overflow-x-clip bg-paper px-6 pb-28 md:pb-40">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-28">
                <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(03) — Approach</p>
                <h2 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85]">
                  How it <br />
                  <span className="text-signal">works.</span>
                </h2>
              </div>
            </div>
            <ol className="cs-steps relative md:col-span-8">
              <span className="absolute left-0 top-0 h-full w-px bg-ink/15" aria-hidden />
              <span className="cs-line absolute left-0 top-0 h-full w-px origin-top bg-signal" aria-hidden />
              {p.approach.map((s, i) => (
                <li key={i} className="cs-step relative grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink/10 py-7 pl-6 md:pl-10">
                  <span className="font-display text-4xl leading-none text-ink/25">{pad(i + 1)}</span>
                  <p className="text-lg leading-relaxed md:text-xl">{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features + stack */}
        <section className="bg-ink px-6 py-24 text-paper md:py-32">
          <div className="grid gap-16 md:grid-cols-2">
            <div className="cs-features">
              <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">(04) — Key features</p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {p.features.map((f) => (
                  <li key={f} className="cs-chip rounded-full border border-paper/25 px-5 py-3 text-base">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">(05) — Stack</p>
              <dl className="mt-8 border-t border-paper/15">
                {p.stack.map((s) => (
                  <div key={s.layer} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-paper/15 py-4">
                    <dt className="font-sans font-medium text-[11px] uppercase tracking-widest" style={{ color: p.accent }}>
                      {s.layer}
                    </dt>
                    <dd className="text-paper/85">{s.tech}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Next project */}
        <section className="cs-next relative overflow-hidden bg-paper">
          <Link href={`/work/${next.slug}`} transitionTypes={["nav-forward"]} className="group block px-6 py-24 focus-visible:outline-offset-[-8px] md:py-36">
            <span className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" style={{ background: next.accent }} />
            <p className="relative font-sans font-medium text-[11px] uppercase tracking-widest text-muted group-hover:text-ink">Next project →</p>
            <p className="cs-next-title relative mt-4 max-w-[14ch] text-balance break-words font-display text-[clamp(2.75rem,9vw,10rem)] uppercase leading-[0.9]">
              {next.title}
            </p>
          </Link>
          <div className="relative flex flex-wrap justify-between gap-4 border-t border-ink/15 px-6 py-6 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
            <span>© 2026 {profile.name}</span>
            <Link href="/#contact" transitionTypes={["nav-back"]} className="transition-colors hover:text-ink">
              Get in touch →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
