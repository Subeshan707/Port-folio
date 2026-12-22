"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { noteDate, type Note } from "@/lib/notes";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Rows of notes. "teaser" is the home-page section; "page" is the /notes index. */
export default function NotesList({ notes, variant }: { notes: Note[]; variant: "teaser" | "page" }) {
  const root = useRef<HTMLElement>(null);
  const isPage = variant === "page";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        if (isPage) {
          gsap.from(".nl-word", { yPercent: 130, duration: 1.1, stagger: 0.08, ease: "expo.out", delay: 0.1 });
        } else {
          gsap.from(".nl-word", { yPercent: 130, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
        }
        gsap.utils.toArray<HTMLElement>(".nl-row").forEach((row) => {
          gsap.from(row, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 92%" } });
        });
        // Big ghost numbers drift against the scroll
        gsap.utils.toArray<HTMLElement>(".nl-num").forEach((n) => {
          gsap.fromTo(n, { yPercent: 30 }, { yPercent: -30, ease: "none", scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: root }
  );

  const Heading = isPage ? "h1" : "h2";

  return (
    <section
      id={isPage ? undefined : "notes"}
      ref={root}
      className={`relative overflow-hidden bg-paper ${isPage ? "min-h-svh pb-24 pt-28 md:pt-36" : "pb-28 pt-28 md:pb-40 md:pt-40"}`}
    >
      <div className="px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-8 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
              {isPage ? (
                <Link href="/" transitionTypes={["nav-back"]} className="transition-colors hover:text-ink">
                  ← Home
                </Link>
              ) : (
                "(07) — Notes"
              )}
            </p>
            <Heading className="font-display text-[clamp(3.5rem,12vw,11rem)] uppercase leading-[0.85]" aria-label="Notes and write-ups">
              {["Notes", "&", "write-ups"].map((w, i) => (
                <span key={i} aria-hidden className="mr-[0.2em] reveal-mask inline-block overflow-hidden align-bottom">
                  <span className={`nl-word inline-block ${i === 2 ? "font-serif normal-case italic text-signal" : ""}`}>{w}</span>
                </span>
              ))}
            </Heading>
          </div>
          {!isPage && (
            <Link
              href="/notes"
              transitionTypes={["nav-forward"]}
              className="rounded-full border border-ink px-6 py-3 font-sans font-medium text-[11px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
            >
              All notes →
            </Link>
          )}
        </div>

        <ul className="mt-16 border-t border-ink/15">
          {notes.map((n, i) => (
            <li key={n.slug} className="nl-row border-b border-ink/15">
              <Link href={`/notes/${n.slug}`} transitionTypes={["nav-forward"]} className="group relative grid gap-4 py-10 md:grid-cols-12 md:items-start md:gap-8 md:py-12">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="nl-num text-outline relative hidden font-display text-7xl leading-none opacity-40 [--stroke:#141a2e] group-hover:[--stroke:#8b8cf0] md:col-span-2 md:block" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative md:col-span-7">
                  <span className="block font-display text-[clamp(2rem,4.5vw,3.75rem)] uppercase leading-[0.95] transition-colors group-hover:text-paper group-focus-visible:text-paper">
                    {n.title}
                  </span>
                  <span className="mt-4 block max-w-2xl text-lg leading-relaxed text-ink/70 transition-colors group-hover:text-paper/70 group-focus-visible:text-paper/70">
                    {n.summary}
                  </span>
                </span>
                <span className="relative flex flex-wrap gap-x-4 gap-y-2 font-sans font-medium text-[11px] uppercase tracking-widest text-muted transition-colors group-hover:text-paper/60 md:col-span-3 md:flex-col md:items-end md:text-right">
                  <span>{noteDate.format(new Date(n.date))}</span>
                  <span>{n.read} min read</span>
                  <span className="text-signal-deep group-hover:text-signal-light group-focus-visible:text-signal-light">{n.tags.slice(0, 2).join(" · ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
