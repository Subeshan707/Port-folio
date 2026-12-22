import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Site styles for every element the notes' Markdown produces
const components: MDXComponents = {
  h2: (props) => <h2 className="mb-5 mt-14 font-display text-[clamp(2rem,4vw,3rem)] uppercase leading-[0.95]" {...props} />,
  h3: (props) => <h3 className="mb-3 mt-10 font-sans font-medium text-xs uppercase tracking-widest text-signal-deep" {...props} />,
  p: (props) => <p className="my-5 text-lg leading-[1.75] text-ink/85" {...props} />,
  ul: (props) => <ul className="my-5 list-none space-y-3 pl-0 text-lg leading-[1.7] text-ink/85" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-3 pl-6 text-lg leading-[1.7] text-ink/85 marker:font-sans marker:text-sm marker:text-signal-deep" {...props} />,
  li: (props) => <li className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-signal [ol>&]:pl-1 [ol>&]:before:hidden" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  em: (props) => <em className="font-serif text-[1.15em] italic" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-10 border-l-2 border-signal pl-6 font-serif text-[clamp(1.6rem,3vw,2.2rem)] italic leading-snug text-ink [&_p]:m-0 [&_p]:text-[length:inherit] [&_p]:leading-[inherit] [&_p]:text-ink" {...props} />
  ),
  code: (props) => <code className="rounded bg-ink/[0.07] px-1.5 py-0.5 font-sans font-medium text-[0.85em]" {...props} />,
  pre: (props) => (
    <pre className="my-6 overflow-x-auto rounded-lg bg-ink p-5 font-sans font-medium text-sm leading-relaxed text-paper [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]" {...props} />
  ),
  hr: () => <hr className="my-12 border-ink/15" />,
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className="text-ink underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-signal-deep" {...props} />
    ) : (
      <a href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-signal-deep" {...props} />
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
