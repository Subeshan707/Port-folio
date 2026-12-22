import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Site styles for every element the notes' Markdown produces (one typeface, no italics)
const link = "font-medium text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal";

const components: MDXComponents = {
  h2: (props) => <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight text-ink" {...props} />,
  h3: (props) => <h3 className="mb-3 mt-8 text-lg font-semibold text-ink" {...props} />,
  p: (props) => <p className="my-5 text-lg leading-relaxed text-ink/85" {...props} />,
  ul: (props) => <ul className="my-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-ink/85 marker:text-signal" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-ink/85 marker:font-semibold marker:text-muted" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  em: (props) => <em className="font-medium not-italic text-ink" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-8 rounded-r-lg border-l-4 border-signal bg-paper-2 px-5 py-4 text-lg not-italic text-ink [&_p]:m-0 [&_p]:text-ink"
      {...props}
    />
  ),
  code: (props) => <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[0.9em] font-medium text-ink" {...props} />,
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg border border-line bg-paper-2 p-5 text-sm leading-relaxed text-ink [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-normal"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-line" />,
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? <Link href={href} className={link} {...props} /> : <a href={href} target="_blank" rel="noreferrer" className={link} {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
