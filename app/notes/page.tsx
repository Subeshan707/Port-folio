import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import NotesList from "@/components/NotesList";
import { notes } from "@/lib/notes";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Notes",
  description: `Write-ups by ${profile.name}: how projects were built, and hackathon results.`,
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  return (
    <PageTransition>
      <main id="main">
        <NotesList notes={notes} variant="page" />
      </main>
    </PageTransition>
  );
}
