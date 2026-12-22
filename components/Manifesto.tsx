"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { about, profile, stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Part = { t: string; serif?: boolean };
const lines: Part[][] = [
  [{ t: "I turn ideas" }],
  [{ t: "into " }, { t: "working", serif: true }],
  [{ t: "products — " }, { t: "full-stack", serif: true }],
  [{ t: "apps, applied " }, { t: "AI", serif: true }],
  [{ t: "& a little " }, { t: "quantum.", serif: true }],
];

export default function Manifesto({ repoCount }: { repoCount: number }) {
  const root = useRef<HTMLElement>(null);
  // Live GitHub count replaces the fallback value of the "repos" stat
  const liveStats = stats.map((s) => (s.id === "repos" ? { ...s, value: repoCount } : s));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        // Lines slide in from alternating sides at different rates
        gsap.utils.toArray<HTMLElement>(".m-line").forEach((line, i) => {
          gsap.fromTo(
            line,
            { xPercent: (i % 2 ? -1 : 1) * (18 + i * 4) },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: line, start: "top bottom", end: "top 35%", scrub: true },
            }
          );
        });

        if (document.querySelector(".m-photo")) {
          gsap.fromTo(
            ".m-photo",
            { yPercent: -10 },
            { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".m-photo", start: "top bottom", end: "bottom top", scrub: true } }
          );
        }

        gsap.fromTo(
          ".m-body",
          { y: 120 },
          { y: -40, ease: "none", scrollTrigger: { trigger: ".m-body", start: "top bottom", end: "bottom top", scrub: true } }
        );

        gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: Number(el.dataset.value),
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(2, "0")),
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative overflow-hidden bg-ink pb-32 pt-24 text-paper md:pb-48">
      <div className="px-6">
        <p className="mb-10 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">(01) — About</p>
        <h2 className="font-display text-[clamp(2.75rem,10.5vw,11rem)] uppercase leading-[0.92]">
          {lines.map((parts, i) => (
            <span key={i} className={`m-line block md:whitespace-nowrap ${i % 2 ? "text-right" : ""}`}>
              {parts.map((p, j) =>
                p.serif ? (
                  <span key={j} className="whitespace-nowrap font-serif normal-case italic text-signal">
                    {p.t}
                  </span>
                ) : (
                  <span key={j}>{p.t}</span>
                )
              )}
            </span>
          ))}
        </h2>
      </div>

      <div className="m-body mt-24 grid gap-12 px-6 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-3">
          {profile.photo && (
            <div className="relative mb-8 aspect-[4/5] w-full max-w-[18rem] overflow-hidden">
              {/* Oversized image drifts inside its frame: classic image parallax */}
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="(min-width: 768px) 22vw, 80vw"
                className="m-photo scale-125 object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
              />
            </div>
          )}
          <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">{profile.education}</p>
        </div>
        <p className="text-xl leading-relaxed text-paper/80 md:col-span-5 md:text-2xl">{about}</p>
        <ul className="md:col-span-4 md:pl-8">
          {liveStats.map((s) => (
            <li key={s.label} className="flex items-baseline justify-between gap-6 border-b border-paper/15 py-5 first:pt-0">
              <span className="max-w-[22ch] text-sm text-paper/60">{s.label}</span>
              <span className="font-display text-5xl md:text-6xl">
                <span className="stat-num" data-value={s.value}>
                  {String(s.value).padStart(2, "0")}
                </span>
                <span className="text-signal">{s.suffix}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
