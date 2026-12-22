"use client";

import { useState } from "react";
import Link from "next/link";
import { categories, profile, projects, type Category } from "@/lib/data";
import { Container, SectionHeading, Tag, buttonSecondary } from "@/components/ui";

type Filter = "All" | Category;

export default function Work({ repoCount }: { repoCount: number }) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const counts: Record<Filter, number> = {
    All: projects.length,
    ...(Object.fromEntries(categories.map((c) => [c, projects.filter((p) => p.categories.includes(c)).length])) as Record<Category, number>),
  };

  return (
    <section id="work" className="border-b border-line py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          intro="AI systems, full-stack web apps and mobile apps. Open a project for the full case study."
          action={
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {(["All", ...categories] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    filter === f ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink/30"
                  }`}
                >
                  {f} <span className={filter === f ? "text-paper/60" : "text-muted"}>{counts[f]}</span>
                </button>
              ))}
            </div>
          }
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--delay": i % 3 } as React.CSSProperties}>
              <Link
                href={`/work/${p.slug}`}
                transitionTypes={["nav-forward"]}
                className="group flex h-full flex-col rounded-xl border border-line bg-white transition-[border-color,box-shadow] hover:border-ink/25 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              >
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-xs font-medium text-muted">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: p.accent }} aria-hidden />
                    {p.categories.join(" · ")} · {p.year}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink group-hover:text-signal">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 4).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <span className="mt-auto pt-5 text-sm font-semibold text-signal">
                    Read case study <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-10">
          <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className={buttonSecondary}>
            All {repoCount} repositories on GitHub ↗
          </a>
        </div>
      </Container>
    </section>
  );
}
