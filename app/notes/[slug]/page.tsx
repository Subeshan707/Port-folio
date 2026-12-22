import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import NoteHeader from "@/components/NoteHeader";
import JsonLd from "@/components/JsonLd";
import { getNote, notes, noteDate } from "@/lib/notes";
import { getProject, profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// Pre-render every note at build time (unknown slugs hit notFound() below)
export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { type: "article", url: `/notes/${slug}`, title: note.title, description: note.summary, publishedTime: note.date },
  };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const { default: Body } = await import(`@/content/notes/${slug}.mdx`);
  const index = notes.indexOf(note);
  const next = notes[(index + 1) % notes.length];
  const project = note.project ? getProject(note.project) : undefined;

  return (
    <PageTransition>
      <main id="main" className="bg-paper">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: note.title,
            description: note.summary,
            datePublished: note.date,
            author: { "@type": "Person", name: profile.name, url: siteUrl },
            url: `${siteUrl}/notes/${slug}`,
            image: `${siteUrl}/notes/${slug}/opengraph-image`,
            keywords: note.tags.join(", "),
          }}
        />
        <NoteHeader note={note} />

        <article className="mx-auto max-w-[44rem] px-6 pb-24">
          <Body />
          {project && (
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="group mt-14 flex items-center justify-between gap-6 border-y border-ink/15 py-6"
            >
              <span>
                <span className="block font-sans font-medium text-[11px] uppercase tracking-widest text-muted">Read the case study</span>
                <span className="mt-1 block font-display text-3xl uppercase transition-colors group-hover:text-signal">{project.title}</span>
              </span>
              <span className="text-2xl transition-transform group-hover:translate-x-2">→</span>
            </Link>
          )}
        </article>

        <section className="border-t border-ink/15">
          <Link href={`/notes/${next.slug}`} transitionTypes={["nav-forward"]} className="group block px-6 py-20 md:py-28">
            <p className="font-sans font-medium text-[11px] uppercase tracking-widest text-muted">Next note →</p>
            <p className="mt-4 max-w-5xl font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.9] transition-colors group-hover:text-signal">
              {next.title}
            </p>
          </Link>
          <div className="flex flex-wrap justify-between gap-4 border-t border-ink/15 px-6 py-6 font-sans font-medium text-[11px] uppercase tracking-widest text-muted">
            <Link href="/notes" transitionTypes={["nav-back"]} className="transition-colors hover:text-ink">
              ← All notes
            </Link>
            <span>
              {noteDate.format(new Date(note.date))} · © 2026 {profile.name}
            </span>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
