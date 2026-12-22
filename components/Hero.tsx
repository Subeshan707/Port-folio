import Link from "next/link";
import { profile, achievements } from "@/lib/data";
import { Container, buttonPrimary, buttonSecondary } from "@/components/ui";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Education", value: "B.Tech Information Technology, SMVEC · 2023–2027" },
  { label: "Focus", value: "AI systems, full-stack web, quantum ML" },
  { label: "Latest result", value: `${achievements[0].name} · 1st place` },
];

const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "LeetCode", href: profile.leetcode },
];

export default function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          {profile.availability && (
            <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              {profile.availability}
            </p>
          )}
          <h1 className="animate-rise mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl" style={{ "--delay": 1 } as React.CSSProperties}>
            {profile.name}
          </h1>
          <p className="animate-rise mt-4 text-xl font-medium text-ink/80 sm:text-2xl" style={{ "--delay": 2 } as React.CSSProperties}>
            {profile.role}
          </p>
          <p className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ "--delay": 3 } as React.CSSProperties}>
            {profile.tagline}
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ "--delay": 4 } as React.CSSProperties}>
            <Link href="/#work" className={buttonPrimary}>
              View projects
            </Link>
            <Link href="/resume" transitionTypes={["nav-forward"]} className={buttonSecondary}>
              Résumé
            </Link>
            <Link href="/#contact" className={buttonSecondary}>
              Contact
            </Link>
          </div>
          <ul className="animate-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted" style={{ "--delay": 5 } as React.CSSProperties}>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <dl className="animate-rise divide-y divide-line rounded-xl border border-line bg-white lg:col-span-5" style={{ "--delay": 3 } as React.CSSProperties}>
          {facts.map((f) => (
            <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="text-sm font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
