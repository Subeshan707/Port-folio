import type { Metadata } from "next";
import Link from "next/link";
import { profile, projects, resume, achievements, certifications } from "@/lib/data";
import PrintButton from "@/components/PrintButton";
import PageTransition from "@/components/PageTransition";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}: ${profile.role}.`,
  alternates: { canonical: "/resume" },
};

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 border-b border-ink/20 pb-2 font-sans font-medium text-[11px] uppercase tracking-widest text-signal-deep print:mb-2 print:text-ink">{children}</h2>
);

const Row = ({ left, right }: { left: React.ReactNode; right?: React.ReactNode }) => (
  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
    <p className="font-semibold">{left}</p>
    {right && <p className="font-sans font-medium text-xs text-muted">{right}</p>}
  </div>
);

export default function Resume() {
  const featured = resume.featured.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);
  const others = projects.filter((p) => !resume.featured.includes(p.slug));

  return (
    <PageTransition>
    <main id="main" className="min-h-svh bg-paper-2 px-4 pb-20 pt-24 print:bg-white print:p-0">
      <div className="mx-auto mb-6 flex max-w-[52rem] items-center justify-between gap-4 font-sans font-medium text-[11px] uppercase tracking-widest print:hidden">
        <Link href="/" transitionTypes={["nav-back"]} className="text-muted transition-colors hover:text-ink">
          ← Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-[52rem] bg-paper p-8 text-[15px] shadow-[0_30px_80px_-30px_rgba(0,0,0,.35)] md:p-14 print:max-w-none print:bg-white print:p-0 print:text-[13px] print:shadow-none">
        <header className="border-b-2 border-ink pb-6">
          <h1 className="break-words font-display text-[clamp(2rem,9vw,4.5rem)] uppercase leading-[0.9]">{profile.name}</h1>
          <p className="mt-2 font-serif text-2xl italic">{profile.role}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-sans font-medium text-[11px] tracking-wide">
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
            <li>
              <a href={siteUrl}>{strip(siteUrl)}</a>
            </li>
          </ul>
        </header>

        <section className="mt-7">
          <H>Summary</H>
          <p className="leading-relaxed">{resume.summary}</p>
        </section>

        <section className="mt-7">
          <H>Education</H>
          <ul className="space-y-4">
            {resume.education.map((e) => (
              <li key={e.school} className="break-inside-avoid">
                <Row
                  left={
                    <>
                      {e.school} <span className="font-normal text-muted">· {e.degree}</span>
                    </>
                  }
                  right={e.when}
                />
                <ul className="mt-1 list-disc space-y-0.5 pl-5">
                  {e.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <H>Projects</H>
          <ul className="space-y-5">
            {featured.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <Row
                  left={
                    <>
                      {p.title} <span className="font-normal text-muted">· {p.categories.join(" / ")}</span>
                    </>
                  }
                  right={p.context?.split("·").pop()?.trim() ?? p.year}
                />
                <ul className="mt-1 list-disc space-y-0.5 pl-5 leading-relaxed">
                  {p.approach.slice(0, 4).map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="mt-1 font-sans font-medium text-[11px] text-muted">
                  {p.stack.map((s) => s.tech).join(" · ")} · {strip(`${profile.github}/${p.repo}`)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-semibold">More projects</p>
          <ul className="mt-1 space-y-1">
            {others.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <span className="font-semibold">{p.title}</span> <span className="text-muted">({p.year})</span> — {p.blurb}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 break-inside-avoid">
          <H>Achievements</H>
          <ul className="list-disc space-y-1 pl-5">
            {achievements.map((a) => (
              <li key={a.name}>
                <span className="font-semibold">{a.name}</span> — {a.result}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 break-inside-avoid">
          <H>Technical skills</H>
          <dl className="space-y-1.5">
            {resume.skills.map((s) => (
              <div key={s.label} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{s.label}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-7 break-inside-avoid">
          <H>Certifications</H>
          <ul className="grid list-disc gap-x-8 gap-y-1 pl-5 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="font-semibold">{c.issuer}</span> — {c.name}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
    </PageTransition>
  );
}
