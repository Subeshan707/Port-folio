import Link from "next/link";
import { noteDate, type Note } from "@/lib/notes";
import { Container, SectionHeading, Tag, buttonSecondary } from "@/components/ui";

/** Note cards. "teaser" is the home-page section; "page" is the /notes index. */
export default function NotesList({ notes, variant }: { notes: Note[]; variant: "teaser" | "page" }) {
  const isPage = variant === "page";

  return (
    <section id={isPage ? undefined : "notes"} className={isPage ? "pb-24 pt-12 sm:pt-16" : "border-b border-line py-20 sm:py-24"}>
      <Container>
        {isPage ? (
          <div className="animate-rise max-w-2xl">
            <Link href="/" transitionTypes={["nav-back"]} className="text-sm font-medium text-muted transition-colors hover:text-ink">
              ← Home
            </Link>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Notes</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Write-ups on projects and hackathons: what I built, what broke and what I would do differently.
            </p>
          </div>
        ) : (
          <SectionHeading
            eyebrow="Notes"
            title="Write-ups"
            intro="Short posts on how a few of the projects were built."
            action={
              <Link href="/notes" transitionTypes={["nav-forward"]} className={buttonSecondary}>
                All notes →
              </Link>
            }
          />
        )}

        <ul className={`mt-10 grid gap-5 ${isPage ? "" : "md:grid-cols-3"}`}>
          {notes.map((n, i) => (
            <li
              key={n.slug}
              data-reveal={isPage ? undefined : true}
              className={isPage ? "animate-rise" : undefined}
              style={{ "--delay": isPage ? i + 1 : i } as React.CSSProperties}
            >
              <Link
                href={`/notes/${n.slug}`}
                transitionTypes={["nav-forward"]}
                className="group flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/25"
              >
                <p className="text-sm text-muted">
                  <time dateTime={n.date}>{noteDate.format(new Date(n.date))}</time> · {n.read} min read
                </p>
                <h3 className={`mt-3 font-semibold tracking-tight text-ink group-hover:text-signal ${isPage ? "text-2xl" : "text-lg"}`}>{n.title}</h3>
                <p className={`mt-3 leading-relaxed text-muted ${isPage ? "max-w-3xl" : "line-clamp-3 text-sm"}`}>{n.summary}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {n.tags.slice(0, 3).map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
