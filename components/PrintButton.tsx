"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-ink px-5 py-3 font-sans font-medium text-[11px] uppercase tracking-widest text-paper transition-colors hover:bg-signal hover:text-paper"
    >
      Save as PDF / Print ↓
    </button>
  );
}
