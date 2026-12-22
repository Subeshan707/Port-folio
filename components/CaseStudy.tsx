import Link from "next/link";
import Image from "next/image";
import { profile, type Project } from "@/lib/data";
import { Container, Tag, buttonPrimary, buttonSecondary } from "@/components/ui";

type Props = { project: Project; index: number; total: number; next: Project };

const h2 = "text-2xl font-semibold tracking-tight text-ink";
const asideCard = "rounded-xl border border-line bg-white p-6";

export default function CaseStudy({ project: p, index, total, next }: Props) {
  // Load-in stagger for the header block
  const delay = (n: number) => ({ "--delay": n }) as React.CSSProperties;

  return (
    <main id="main" className="pb-24 pt-10 sm:pt-14">
      <Container>
        {/* Header */}
        <header className="max-w-3xl">
          <div className="animate-rise" style={delay(0)}>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
              <Link href="/#work" transitionTypes={["nav-back"]} className="font-medium transition-colors hover:text-ink">
                ← All projects
              </Link>
              <span>
                Project {index + 1} of {total}
              </span>
            </div>
          </div>
          <p style={delay(1)} className="animate-rise mt-8 text-sm font-semibold text-signal">
            {p.categories.join(" · ")} · {p.year}
          </p>
          <h1 style={delay(1)} className="animate-rise mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {p.title}
          </h1>
          <p style={delay(2)} className="animate-rise mt-5 text-lg leading-relaxed text-muted sm:text-xl">
            {p.blurb}
          </p>
          {p.context && (
            <p style={delay(2)} className="animate-rise mt-4 text-sm font-medium text-ink">
              {p.context}
            </p>
          )}
          <div className="animate-rise" style={delay(3)}>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`${profile.github}/${p.repo}`} target="_blank" rel="noreferrer" className={buttonPrimary}>
                View code on GitHub ↗
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className={buttonSecondary}>
                  Live demo ↗
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Screenshot, when there is a real one (the generated cover would only repeat the header) */}
        {p.image && (
          <figure style={delay(4)} className="animate-rise mt-12">
            <div className="relative aspect-[1200/630] overflow-hidden rounded-xl border border-line bg-white">
              <Image
                src={p.image}
                alt={p.imageAlt ?? `${p.title} screenshot`}
                fill
                priority
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-contain object-center"
              />
            </div>
            {p.imageAlt && <figcaption className="mt-3 text-sm text-muted">{p.imageAlt}</figcaption>}
          </figure>
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          {/* Story */}
          <div className="max-w-3xl space-y-14">
            <section data-reveal>
              <h2 className={h2}>Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{p.overview}</p>
            </section>

            <section data-reveal>
              <h2 className={h2}>The problem</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{p.problem}</p>
            </section>

            <section data-reveal>
              <h2 className={h2}>Approach</h2>
              <ol className="mt-6 space-y-5">
                {p.approach.map((s, i) => (
                  <li key={i} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper-2 text-sm font-semibold text-ink">{i + 1}</span>
                    <p className="leading-relaxed text-ink/80">{s}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section data-reveal>
              <h2 className={h2}>Key features</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-lg border border-line bg-white px-4 py-3 text-ink/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Facts */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <section data-reveal className={asideCard}>
              <h2 className="text-sm font-semibold text-ink">Results</h2>
              <ul className="mt-4 space-y-4">
                {p.results.map((r) => (
                  <li key={r.label}>
                    <p className="text-2xl font-semibold tracking-tight text-ink">{r.value}</p>
                    <p className="text-sm text-muted">{r.label}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section data-reveal style={{ "--delay": 1 } as React.CSSProperties} className={asideCard}>
              <h2 className="text-sm font-semibold text-ink">Stack</h2>
              <dl className="mt-3 divide-y divide-line">
                {p.stack.map((s) => (
                  <div key={s.layer} className="py-2.5">
                    <dt className="text-xs font-medium text-muted">{s.layer}</dt>
                    <dd className="text-sm text-ink">{s.tech}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          transitionTypes={["nav-forward"]}
          data-reveal
          className="group mt-20 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/25 sm:p-8"
        >
          <span>
            <span className="block text-sm text-muted">Next project</span>
            <span className="mt-1 block text-xl font-semibold tracking-tight text-ink group-hover:text-signal sm:text-2xl">{next.title}</span>
          </span>
          <span className="text-xl text-muted transition-colors group-hover:text-signal" aria-hidden>
            →
          </span>
        </Link>
      </Container>
    </main>
  );
}
