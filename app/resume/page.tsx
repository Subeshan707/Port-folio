import type { Metadata } from "next";
import Link from "next/link";
import { profile, about, projects, journey, certifications, skillRows } from "@/lib/data";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name}: ${profile.role}.`,
  alternates: { canonical: "/resume" },
};

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 border-b border-ink/20 pb-2 font-mono text-[11px] uppercase tracking-widest text-signal print:text-ink">{children}</h2>
);

export default function Resume() {
  const experience = journey.filter((j) => !j.title.startsWith("B.Tech"));
  const skills = [
    { label: "Web", items: skillRows[0] },
    { label: "AI / Data", items: skillRows[1] },
    { label: "Mobile, cloud & tools", items: skillRows[2] },
  ];

  return (
    <main id="main" className="min-h-svh bg-paper-2 px-4 pb-20 pt-24 print:bg-white print:p-0">
      <div className="mx-auto mb-6 flex max-w-[52rem] items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest print:hidden">
        <Link href="/" className="text-muted transition-colors hover:text-ink">
          ← Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-[52rem] bg-paper p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,.35)] md:p-14 print:max-w-none print:bg-white print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-ink pb-6">
          <div>
            <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] uppercase leading-[0.9]">{profile.name}</h1>
            <p className="mt-2 font-serif text-2xl italic">{profile.role}</p>
          </div>
          <ul className="space-y-1 font-mono text-[11px] tracking-wide">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.github}>{strip(profile.github)}</a>
            </li>
            <li>
              <a href={profile.linkedin}>{strip(profile.linkedin)}</a>
            </li>
          </ul>
        </header>

        <section className="mt-8">
          <H>Profile</H>
          <p className="text-[15px] leading-relaxed">{about}</p>
        </section>

        <section className="mt-8 break-inside-avoid">
          <H>Education</H>
          <div className="flex flex-wrap justify-between gap-2">
            <p className="font-semibold">B.Tech, Information Technology</p>
            <p className="font-mono text-xs text-muted">{journey[0].when}</p>
          </div>
          <p className="text-[15px]">{journey[0].org}</p>
        </section>

        <section className="mt-8">
          <H>Experience &amp; achievements</H>
          <ul className="space-y-4">
            {experience.map((e) => (
              <li key={e.title} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">
                    {e.title} <span className="font-normal text-muted">· {e.org}</span>
                  </p>
                  <p className="font-mono text-xs text-muted">{e.when}</p>
                </div>
                <p className="text-[15px] leading-relaxed">{e.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <H>Selected projects</H>
          <ul className="space-y-4">
            {projects.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">
                    {p.title}
                    {p.context && <span className="font-normal text-muted"> · {p.context}</span>}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {p.year} · {strip(`${profile.github}/${p.repo}`)}
                  </p>
                </div>
                <p className="text-[15px] leading-relaxed">{p.blurb}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">{p.tags.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 break-inside-avoid">
          <H>Skills</H>
          <dl className="space-y-2 text-[15px]">
            {skills.map((s) => (
              <div key={s.label} className="grid gap-1 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{s.label}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8 break-inside-avoid">
          <H>Certifications</H>
          <ul className="space-y-1 text-[15px]">
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="font-semibold">{c.name}</span> <span className="text-muted">· {c.issuer}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
