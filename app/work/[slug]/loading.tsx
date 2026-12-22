// Shown for an instant while a case study streams in on client navigation
export default function Loading() {
  return (
    <main id="main" className="mx-auto min-h-[60svh] w-full max-w-6xl px-5 pt-14 sm:px-8" aria-busy="true">
      <p className="text-sm text-muted">Loading case study…</p>
    </main>
  );
}
