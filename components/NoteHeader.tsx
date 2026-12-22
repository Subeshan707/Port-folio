import Link from "next/link";
import { noteDate, type Note } from "@/lib/notes";
import { Tag } from "@/components/ui";

export default function NoteHeader({ note }: { note: Note }) {
  const delay = (n: number) => ({ "--delay": n }) as React.CSSProperties;

  return (
    <header className="pb-10 pt-10 sm:pt-14">
      <div className="animate-rise flex flex-wrap items-center justify-between gap-3 text-sm text-muted" style={delay(0)}>
        <Link href="/notes" transitionTypes={["nav-back"]} className="font-medium transition-colors hover:text-ink">
          ← All notes
        </Link>
        <span>
          <time dateTime={note.date}>{noteDate.format(new Date(note.date))}</time> · {note.read} min read
        </span>
      </div>
      <h1 className="animate-rise mt-8 text-3xl font-semibold tracking-tight text-ink sm:text-4xl" style={delay(1)}>
        {note.title}
      </h1>
      <p className="animate-rise mt-4 text-lg leading-relaxed text-muted" style={delay(2)}>
        {note.summary}
      </p>
      <ul className="animate-rise mt-5 flex flex-wrap gap-2" style={delay(2)}>
        {note.tags.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>
    </header>
  );
}
