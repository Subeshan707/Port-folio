import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import NoteHeader from "@/components/NoteHeader";
import JsonLd from "@/components/JsonLd";
import { getNote, notes } from "@/lib/notes";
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
      <main id="main">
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
        <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
          <NoteHeader note={note} />

          <article className="border-t border-line pt-8">
            <Body />
          </article>

          {project && (
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="group mt-12 flex items-center justify-between gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-ink/25"
            >
              <span>
                <span className="block text-sm text-muted">Related project</span>
                <span className="mt-0.5 block font-semibold text-ink group-hover:text-signal">{project.title}</span>
              </span>
              <span className="text-muted group-hover:text-signal" aria-hidden>
                →
              </span>
            </Link>
          )}

          <nav aria-label="More notes" className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm">
            <Link href="/notes" transitionTypes={["nav-back"]} className="font-medium text-muted transition-colors hover:text-ink">
              ← All notes
            </Link>
            <Link href={`/notes/${next.slug}`} transitionTypes={["nav-forward"]} className="group text-right">
              <span className="block text-muted">Next note</span>
              <span className="font-medium text-ink group-hover:text-signal">{next.title} →</span>
            </Link>
          </nav>
        </div>
      </main>
    </PageTransition>
  );
}
