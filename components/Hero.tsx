"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const letters = "SUBESHAN".split("");
// Per-letter depth: sign = direction, magnitude = speed
const depth = [-0.9, 0.55, -0.35, 1, -0.7, 0.3, -1.1, 0.75];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        // Intro on page load: letters rise out of their masks, details fade up
        gsap.from(".h-letter", { yPercent: 115, duration: 1.3, stagger: 0.06, delay: 0.1, ease: "expo.out" });
        gsap.from(".h-fade", { opacity: 0, y: 16, duration: 1, stagger: 0.07, delay: 0.6, ease: "power3.out" });

        // Idle spin is skipped in calm mode; the badge still turns with scroll (see timeline below)
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.to(".h-badge-spin", { rotate: 360, duration: 18, repeat: -1, ease: "none" });
        }

        // Pinned scroll scene: letters scatter in depth, then an ink portal swallows the frame
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", scrub: 1, pin: true },
        });
        tl.to(
          ".h-letter-wrap",
          {
            y: (i: number) => depth[i] * window.innerHeight * 0.45,
            rotate: (i: number) => depth[i] * 16,
            ease: "none",
          },
          0
        )
          .to(".h-meta", { opacity: 0, y: -40, ease: "none", duration: 0.3 }, 0)
          .to(".h-badge", { rotate: 220, scale: 1.8, ease: "none" }, 0)
          .fromTo(
            ".h-portal",
            { clipPath: "circle(0% at 50% 55%)" },
            { clipPath: "circle(150% at 50% 55%)", ease: "power2.in", duration: 0.75 },
            0.2
          )
          .fromTo(".h-portal-text", { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", duration: 0.35 }, 0.6);
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative h-svh overflow-hidden bg-paper portrait:min-h-[560px]">
      {/* Meta row */}
      <div className="h-meta absolute inset-x-0 top-20 grid grid-cols-2 gap-4 px-6 font-mono text-[11px] uppercase tracking-widest text-muted md:grid-cols-4">
        <span className="h-fade inline-flex items-center gap-2 text-ink">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          {profile.availability}
        </span>
        <span className="h-fade text-right md:text-left">{profile.role}</span>
        <span className="h-fade hidden md:block">Final-year B.Tech IT</span>
        <span className="h-fade hidden text-right md:block">
          11.93°N · 79.83°E
          <br />
          Puducherry, IN
        </span>
      </div>

      {/* Giant name: each letter is its own parallax layer */}
      <h1
        aria-label={profile.name}
        className="absolute inset-x-0 top-1/2 grid -translate-y-1/2 grid-cols-4 justify-items-center px-[2vw] font-display text-[min(41vw,27svh)] uppercase leading-[0.86] whitespace-nowrap landscape:flex landscape:justify-between landscape:px-[1.5vw] landscape:text-[min(24.5vw,46svh)] landscape:leading-[0.82] md:flex md:justify-between md:px-[1.5vw] md:text-[min(24.5vw,46svh)] md:leading-[0.82]"
      >
        {letters.map((l, i) => (
          <span key={i} className="h-letter-wrap inline-block overflow-hidden" aria-hidden>
            <span className={`h-letter inline-block ${i === 3 ? "text-signal" : ""}`}>{l}</span>
          </span>
        ))}
      </h1>

      {/* Rotating badge */}
      <div className="h-badge h-fade absolute bottom-24 right-6 h-28 w-28 md:bottom-28 md:right-[7vw] md:h-36 md:w-36 [@media(max-height:700px)]:hidden" aria-hidden>
        <svg viewBox="0 0 100 100" className="h-badge-spin h-full w-full">
          <defs>
            <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="fill-ink font-mono text-[9.5px] uppercase tracking-[0.18em]">
            <textPath href="#badge-circle">Web • AI • Quantum • Full-stack •</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center font-serif text-4xl text-signal">✳</span>
      </div>

      {/* Bottom row */}
      <div className="h-meta absolute inset-x-6 bottom-6 flex items-end justify-between gap-6">
        <p className="h-fade max-w-[16ch] font-serif text-3xl italic leading-[1.05] md:max-w-none md:text-4xl [@media(max-height:500px)]:max-w-none [@media(max-height:500px)]:text-lg">
          Continuously learning,
          <br className="[@media(max-height:500px)]:hidden" /> constantly evolving.
        </p>
        <span className="h-fade hidden font-mono text-[11px] uppercase tracking-widest text-muted md:block">Cobalakirouchenin</span>
        <span className="h-fade font-mono text-[11px] uppercase tracking-widest">Scroll ↓</span>
      </div>

      {/* Ink portal that opens into the next section */}
      <div
        className="h-portal absolute inset-0 z-20 grid place-items-center bg-ink px-6 text-center text-paper"
        style={{ clipPath: "circle(0% at 50% 55%)" }}
      >
        <div className="h-portal-text">
          <p className="font-serif text-[clamp(1.6rem,4vw,3.5rem)] italic">building at the intersection of</p>
          <p className="mt-2 font-display text-[clamp(3rem,11vw,10rem)] uppercase leading-[0.9]">
            Web <span className="text-signal">·</span> AI <span className="text-signal">·</span> Quantum
          </p>
        </div>
      </div>
    </section>
  );
}
