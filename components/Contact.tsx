"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/lib/data";
import { useLocalTime } from "@/lib/motion";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "LeetCode", href: profile.leetcode },
  { label: "Email", href: `mailto:${profile.email}` },
  ...(profile.resume ? [{ label: "Résumé", href: profile.resume }] : []),
];

const word = "LET'S TALK".split("");

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const time = useLocalTime();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        const st = { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true };
        // Curtain reveal: content starts tucked up and settles as the page ends
        gsap.fromTo(".ct-inner", { yPercent: -45 }, { yPercent: 0, ease: "none", scrollTrigger: st });
        gsap.fromTo(
          ".ct-char",
          { yPercent: 100 },
          {
            yPercent: 0,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom bottom", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-ink text-paper">
      <div className="ct-inner flex flex-col md:min-h-svh justify-between px-6 pb-6 pt-28">
        <div>
          <div className="flex items-start justify-between gap-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-paper/50">(08) — Contact</p>
            <p className="max-w-xs text-right font-serif text-2xl italic leading-tight text-paper/70 md:text-3xl">
              Have an idea, an internship or a hackathon team?
            </p>
          </div>
          <h2 className="mt-10 flex justify-between font-display text-[clamp(3rem,18vw,19rem)] uppercase leading-[0.82]" aria-label="Let's talk">
            {word.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden" aria-hidden>
                <span className={`ct-char inline-block whitespace-pre ${ch === "'" ? "text-signal-light" : ""}`}>{ch}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-16">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-end">
            <div>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-block max-w-full break-words font-serif text-[clamp(1.6rem,4.4vw,4.5rem)] italic leading-none"
              >
                {profile.email}
                <span className="mt-2 block h-[2px] origin-left scale-x-0 bg-signal-light transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
              <CopyEmail email={profile.email} />
              {profile.resume && (
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-paper/40 px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-signal-light hover:text-signal-light"
                >
                  Résumé ↗
                </a>
              )}
              </div>
            </div>
            <ContactForm />
          </div>

          <div className="mt-16 grid gap-8 border-t border-paper/15 pt-6 font-mono text-[11px] uppercase tracking-widest text-paper/60 md:grid-cols-4">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-signal-light">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <span>Puducherry {time && <>— {time} IST</>}</span>
            <div className="flex justify-between gap-6 md:justify-end">
              <span>© 2026 {profile.name}</span>
              <a href="#top" className="transition-colors hover:text-signal-light">
                Top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
