"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { noteDate, type Note } from "@/lib/notes";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function NoteHeader({ note }: { note: Note }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".nh-word", { yPercent: 130, duration: 1, stagger: 0.05, ease: "expo.out", delay: 0.1 });
      gsap.from(".nh-fade", { opacity: 0, y: 16, duration: 0.8, stagger: 0.08, delay: 0.4, ease: "power3.out" });
      // Title drifts up and fades as the article starts
      gsap.to(".nh-title", {
        yPercent: -25,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [note.slug], revertOnUpdate: true }
  );

  return (
    <header ref={root} className="px-6 pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="nh-fade flex flex-wrap items-center justify-between gap-4 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
        <Link href="/notes" transitionTypes={["nav-back"]} className="transition-colors hover:text-ink">
          ← All notes
        </Link>
        <span>
          {noteDate.format(new Date(note.date))} · {note.read} min read
        </span>
      </div>
      <h1 aria-label={note.title} className="nh-title mt-12 max-w-6xl font-display text-[clamp(2.8rem,8vw,8rem)] uppercase leading-[0.9]">
        {note.title.split(" ").map((w, i) => (
          <span key={i} aria-hidden className="mr-[0.2em] reveal-mask inline-block overflow-hidden align-bottom">
            <span className="nh-word inline-block">{w}</span>
          </span>
        ))}
      </h1>
      <p className="nh-fade mt-8 max-w-3xl font-serif text-2xl italic leading-snug md:text-3xl">{note.summary}</p>
      <ul className="nh-fade mt-6 flex flex-wrap gap-2">
        {note.tags.map((t) => (
          <li key={t} className="rounded-full border border-ink/30 px-3 py-1 font-sans font-medium text-[11px] uppercase tracking-wider">
            {t}
          </li>
        ))}
      </ul>
    </header>
  );
}
