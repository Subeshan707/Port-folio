"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { certifications } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const palettes = [
  { bg: "#5b5bd6", fg: "#ffffff", sub: "rgba(255,255,255,.75)" },
  { bg: "#141a2e", fg: "#f5f6fa", sub: "rgba(245,246,250,.65)" },
  { bg: "#e5e8f1", fg: "#141a2e", sub: "rgba(20,26,46,.65)" },
];

export default function Certifications() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".c-card");
        // Deck effect: each card tips back and darkens as the next one lands on it
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.fromTo(card, { scale: 1, rotateX: 0, filter: "brightness(1)" }, {
            scale: 0.86 + i * 0.02,
            rotateX: 10,
            filter: "brightness(0.6)",
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
          });
        });
        gsap.fromTo(
          ".c-head",
          { xPercent: 1 },
          { xPercent: -1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="certs" ref={root} className="relative bg-paper pb-32 pt-28 md:pt-40">
      <div className="overflow-x-clip px-6">
        <p className="mb-8 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">(06) — Certifications</p>
        <h2 className="c-head font-display text-[clamp(3.5rem,11.5vw,15rem)] md:whitespace-nowrap uppercase leading-[0.82]">
          Certified <span className="font-serif normal-case italic text-signal">&amp;</span> curious
        </h2>
      </div>

      <ul className="mx-auto mt-20 max-w-6xl px-6 [perspective:1400px]">
        {certifications.map((c, i) => {
          const pal = palettes[i % palettes.length];
          return (
            <li key={c.name} className="sticky mb-6" style={{ top: `calc(14vh + ${i * 22}px)` }}>
              <article
                className="c-card grid min-h-[48vh] origin-top grid-cols-1 gap-6 rounded-md p-8 md:grid-cols-12 md:p-12"
                style={{ background: pal.bg, color: pal.fg }}
              >
                <span className="font-display text-[clamp(5rem,12vw,11rem)] leading-[0.8] md:col-span-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col justify-between gap-8 md:col-span-8">
                  <p className="font-sans font-medium text-[11px] uppercase tracking-widest" style={{ color: pal.sub }}>
                    Certificate {String(i + 1).padStart(2, "0")} / {String(certifications.length).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="font-display text-[clamp(2rem,4.6vw,4.25rem)] uppercase leading-[0.95]">{c.name}</h3>
                    <p className="mt-4 font-serif text-2xl italic" style={{ color: pal.sub }}>
                      {c.issuer}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
