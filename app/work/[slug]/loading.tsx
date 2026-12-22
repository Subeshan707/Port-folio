// Shown for an instant while a case study streams in on client navigation
export default function Loading() {
  return (
    <main id="main" className="min-h-svh bg-paper px-6 pt-28" aria-busy="true">
      <p className="animate-pulse font-sans font-medium text-[11px] uppercase tracking-widest text-muted">Loading case study…</p>
    </main>
  );
}
