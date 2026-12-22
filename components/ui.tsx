// Small shared layout pieces so every section lines up and reads the same way.

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type HeadingProps = {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, intro, action, as: Tag = "h2" }: HeadingProps) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-signal">{eyebrow}</p>
        <Tag className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</Tag>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-md bg-paper-2 px-2 py-0.5 text-xs font-medium text-ink/75">{children}</span>;
}

export const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/85";
export const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-paper-2";
export const textLink = "font-medium text-signal underline-offset-4 transition-colors hover:underline";
