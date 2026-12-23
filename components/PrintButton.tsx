/** Downloads the original CV PDF (public/Subeshan_Cobalakirouchenin_CV.pdf). */
export const cvPdf = "/Subeshan_Cobalakirouchenin_CV.pdf";

export default function PrintButton() {
  return (
    <a
      href={cvPdf}
      download="Subeshan_Cobalakirouchenin_CV.pdf"
      className="rounded-full bg-ink px-5 py-3 font-sans font-medium text-[11px] uppercase tracking-widest text-paper transition-colors hover:bg-signal hover:text-paper"
    >
      Download PDF ↓
    </a>
  );
}
