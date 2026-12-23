"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/lib/data";
import type { GitHubStats } from "@/lib/github";
import type { LeetCodeStats } from "@/lib/leetcode";
import type { Contributions } from "@/lib/contributions";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Fixed time zone so server and client format dates identically (no hydration mismatch)
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// Heatmap shades on the ink background: empty → full signal orange
const levelColor = ["rgba(245,246,250,0.08)", "rgba(139,140,240,0.3)", "rgba(139,140,240,0.55)", "rgba(139,140,240,0.8)", "#8b8cf0"];

type Props = { github: GitHubStats; leetcode: LeetCodeStats | null; contributions: Contributions | null };

export default function Activity({ github, leetcode, contributions }: Props) {
  const root = useRef<HTMLElement>(null);
  const maxLang = Math.max(1, ...github.languages.map((l) => l.count));

  const big = [
    { value: github.publicRepos, label: "Public repositories", suffix: "" },
    ...(github.years !== null && github.since ? [{ value: github.years, label: `Years on GitHub · since ${github.since}`, suffix: "+" }] : []),
    { value: github.languages.length, label: "Main languages", suffix: "" },
    ...(leetcode ? [{ value: leetcode.total, label: "LeetCode problems solved", suffix: "" }] : []),
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        gsap.fromTo(
          ".a-ghost",
          { xPercent: 0 },
          { xPercent: -35, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
        gsap.utils.toArray<HTMLElement>(".a-num").forEach((el) => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: Number(el.dataset.value),
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(2, "0")),
          });
        });
        // Bars grow with the scroll, each at a slightly different pace
        gsap.utils.toArray<HTMLElement>(".a-bar").forEach((bar, i) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: bar, start: "top 95%", end: `top ${60 - (i % 4) * 6}%`, scrub: true } }
          );
        });
        // Heatmap fills in week by week, left to right, as it scrolls into view
        gsap.fromTo(
          ".a-week",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, stagger: 0.012, ease: "power2.out", duration: 0.5, scrollTrigger: { trigger: ".a-heat", start: "top 85%" } }
        );
        gsap.utils.toArray<HTMLElement>(".a-row").forEach((row, i) => {
          gsap.from(row, { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 92%" } });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="activity" ref={root} className="relative overflow-hidden bg-ink py-28 text-paper md:py-40">
      <span
        className="a-ghost text-outline pointer-events-none absolute top-10 left-0 whitespace-nowrap font-display text-[26vw] uppercase leading-none opacity-20 [--stroke:#f5f6fa]"
        aria-hidden
      >
        GitHub · LeetCode · GitHub
      </span>

      <div className="relative px-6">
        <p className="mb-8 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">(03) — Activity · updated daily</p>
        <h2 className="font-display text-[clamp(3.5rem,12vw,11rem)] uppercase leading-[0.85]">
          Still <span className="font-serif normal-case italic text-signal-light">shipping.</span>
        </h2>

        {/* Headline numbers */}
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/15 pt-10 md:grid-cols-4">
          {big.map((b) => (
            <li key={b.label}>
              <p className="font-display text-[clamp(3rem,7vw,6rem)] leading-none">
                <span className="a-num" data-value={b.value}>
                  {String(b.value).padStart(2, "0")}
                </span>
                <span className="text-signal-light">{b.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-paper/60">{b.label}</p>
            </li>
          ))}
        </ul>

        {/* Contribution calendar */}
        {contributions && (
          <div className="mt-20">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">
                <span className="text-paper">{contributions.total}</span> GitHub contributions · last 12 months
              </h3>
              <span className="flex items-center gap-1.5 font-sans font-medium text-[10px] uppercase tracking-widest text-paper/60" aria-hidden>
                Less
                {levelColor.map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />
                ))}
                More
              </span>
            </div>
            {/* Scrolls sideways on phones, newest weeks first in view */}
            <div className="a-heat -mx-6 overflow-x-auto px-6 pb-2 [direction:rtl] [scrollbar-width:thin] md:mx-0 md:overflow-visible md:px-0 md:[direction:ltr]">
              <div className="inline-flex gap-[3px] [direction:ltr] md:flex md:w-full" role="img" aria-label={`${contributions.total} GitHub contributions in the last 12 months`}>
                {contributions.weeks.map((week, w) => {
                  const first = week.find(Boolean);
                  const showMonth = first && (w === 0 || first.date.slice(8) <= "07");
                  return (
                    <div key={w} className="a-week relative flex flex-col gap-[3px] pt-5 md:flex-1">
                      <span className="absolute left-0 top-0 whitespace-nowrap font-sans font-medium text-[10px] uppercase leading-none text-paper/60">
                        {showMonth ? monthFmt.format(new Date(first.date)) : ""}
                      </span>
                      {week.map((d, i) =>
                        d ? (
                          <span
                            key={i}
                            title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${dayFmt.format(new Date(d.date))}`}
                            className="h-[11px] w-[11px] rounded-[2px] md:aspect-square md:h-auto md:w-full"
                            style={{ background: levelColor[d.level] ?? levelColor[0] }}
                          />
                        ) : (
                          <span key={i} className="h-[11px] w-[11px] md:aspect-square md:h-auto md:w-full" />
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          {/* Languages */}
          {github.languages.length > 0 && (
            <div className="lg:col-span-4">
              <h3 className="mb-6 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">Languages · by repository</h3>
              <ul className="space-y-4">
                {github.languages.map((l) => (
                  <li key={l.name}>
                    <div className="mb-1.5 flex justify-between font-sans font-medium text-xs uppercase tracking-wider">
                      <span>{l.name}</span>
                      <span className="text-paper/50">{l.count}</span>
                    </div>
                    <div className="h-2 bg-paper/10">
                      <div className="a-bar h-full origin-left bg-signal-light" style={{ width: `${(l.count / maxLang) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* LeetCode */}
          {leetcode && (
            <div className="lg:col-span-3">
              <h3 className="mb-6 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">LeetCode · solved</h3>
              <ul className="space-y-4">
                {[
                  { k: "Easy", v: leetcode.easy, c: "#10b981" },
                  { k: "Medium", v: leetcode.medium, c: "#f59e0b" },
                  { k: "Hard", v: leetcode.hard, c: "#f87171" },
                ].map((d) => (
                  <li key={d.k}>
                    <div className="mb-1.5 flex justify-between font-sans font-medium text-xs uppercase tracking-wider">
                      <span>{d.k}</span>
                      <span className="text-paper/50">{d.v}</span>
                    </div>
                    <div className="h-2 bg-paper/10">
                      <div className="a-bar h-full origin-left" style={{ width: `${(d.v / Math.max(1, leetcode.total)) * 100}%`, background: d.c }} />
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block font-sans font-medium text-[11px] uppercase tracking-widest text-paper/60 transition-colors hover:text-signal-light"
              >
                LeetCode profile ↗
              </a>
            </div>
          )}

          {/* Recently pushed */}
          {github.recent.length > 0 && (
            <div className="lg:col-span-5">
              <h3 className="mb-6 font-sans font-medium text-[11px] uppercase tracking-widest text-paper/50">Recently pushed</h3>
              <ul className="border-t border-paper/15">
                {github.recent.map((r) => (
                  <li key={r.name} className="a-row border-b border-paper/15">
                    <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-4 py-4">
                      <span className="min-w-0">
                        <span className="block truncate font-display text-2xl uppercase leading-tight transition-colors group-hover:text-signal-light">
                          {r.name.replace(/[-_]/g, " ")}
                        </span>
                        <span className="font-sans font-medium text-[11px] uppercase tracking-wider text-paper/50">
                          {r.language ?? "—"} · {dateFmt.format(new Date(r.pushedAt))}
                        </span>
                      </span>
                      <span className="shrink-0 text-xl transition-transform group-hover:-rotate-45">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
