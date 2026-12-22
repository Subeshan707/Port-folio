"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journey } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        gsap.fromTo(
          ".j-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".j-list", start: "top 75%", end: "bottom 55%", scrub: true } }
        );

        gsap.utils.toArray<HTMLElement>(".j-item").forEach((item) => {
          // Outlined date floats at a different depth than its content
          gsap.fromTo(
            item.querySelector(".j-date"),
            { yPercent: 50 },
            { yPercent: -50, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } }
          );
          gsap.from(item.querySelector(".j-body"), {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 80%" },
          });
          gsap.fromTo(
            item.querySelector(".j-dot"),
            { scale: 0 },
            { scale: 1, ease: "back.out(3)", duration: 0.5, scrollTrigger: { trigger: item, start: "top 60%" } }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="path" ref={root} className="relative bg-ink py-28 text-paper md:py-40">
      <div className="grid gap-16 px-6 md:grid-cols-12">
        {/* Sticky heading */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="mb-8 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">(05) — Path</p>
            <h2 className="font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.82]">
              The
              <br />
              Path<span className="text-signal-light">.</span>
            </h2>
            <p className="mt-6 max-w-sm font-serif text-3xl italic leading-tight text-paper/70">
              From classrooms to a hackathon win, one milestone at a time.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <ol className="j-list relative md:col-span-7">
          <span className="absolute left-0 top-0 h-full w-px bg-paper/15" aria-hidden />
          <span className="j-line absolute left-0 top-0 h-full w-px origin-top bg-signal-light" aria-hidden />
          {journey.map((m) => (
            <li key={m.title} className="j-item relative pb-24 pl-10 last:pb-0 md:pl-16">
              <span className="j-dot absolute -left-[7px] top-3 h-[15px] w-[15px] rounded-full bg-signal-light" aria-hidden />
              <p className="j-date text-outline font-display text-[clamp(2.75rem,6vw,5.5rem)] uppercase leading-none [--stroke:#f5f6fa80]">
                {m.when}
              </p>
              <div className="j-body mt-6">
                <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] uppercase leading-none">{m.title}</h3>
                <p className="mt-3 font-sans font-medium text-[11px] uppercase tracking-widest text-signal-light">{m.org}</p>
                <p className="mt-4 max-w-lg text-lg text-paper/70">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
