"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { skillRows } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const all = skillRows.flat();
const half = Math.ceil(all.length / 2);
const tapes = [
  { items: all.slice(0, half), cls: "bg-signal text-paper -rotate-[4deg]", dir: -1 },
  { items: all.slice(half), cls: "bg-ink text-paper rotate-[3deg]", dir: 1 },
];

export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        const rows = gsap.utils.toArray<HTMLElement>(".mq-track").map((el, i) => ({
          el,
          x: 0,
          dir: tapes[i].dir,
          set: gsap.quickSetter(el, "x", "px"),
        }));
        let boost = 0;
        // Calm mode: with "reduce motion" on, tapes only move while the visitor scrolls (no idle drift)
        const drift = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.8;
        let scrollDir = 1;

        // Scrolling speeds the tapes up; scrolling back reverses them
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            boost = Math.min(Math.abs(self.getVelocity()) / 120, 30);
            scrollDir = self.direction;
          },
        });

        const tick = () => {
          rows.forEach((r) => {
            const w = r.el.scrollWidth / 2;
            r.x = gsap.utils.wrap(-w, 0, r.x + (drift + boost) * r.dir * scrollDir);
            r.set(r.x);
          });
          boost *= 0.93;
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          st.kill();
        };
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} className="relative overflow-hidden bg-paper py-[14vw]" aria-label="Skills">
      <h2 className="sr-only">Skills</h2>
      <p className="absolute left-6 top-8 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(04) — Toolkit</p>
      <div className="relative">
        {tapes.map((t, i) => (
          <div key={i} className={`${t.cls} relative -mx-10 ${i === 1 ? "mt-[5vw]" : ""} py-4 md:py-5`}>
            <div className="mq-track flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                  {t.items.map((s) => (
                    <li key={s} className="flex items-center whitespace-nowrap font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-none">
                      <span className="px-6">{s}</span>
                      <span className={`font-serif text-[0.7em] ${i === 0 ? "text-paper" : "text-signal"}`}>✳</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
