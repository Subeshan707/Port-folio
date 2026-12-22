import { profile } from "@/lib/data";
import { getNote, noteDate } from "@/lib/notes";
import { ogCard } from "@/lib/og";

export const alt = "Note cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function NoteImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNote(slug);
  return ogCard({
    eyebrow: n ? `Note · ${noteDate.format(new Date(n.date))} · ${n.read} min read` : "Note",
    title: n?.title ?? "Notes",
    body: n?.summary,
    chips: n?.tags,
    footer: profile.name,
  });
}
