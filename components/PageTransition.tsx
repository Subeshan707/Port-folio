import { ViewTransition } from "react";

/**
 * Animates the whole page when navigating between routes. Links tag their navigation
 * with transitionTypes: "nav-forward" (deeper: a case study, a note, the résumé) or
 * "nav-back" (back to the home page). The animations live in globals.css.
 * Must wrap each page (not the layout): layouts persist, so enter/exit never fire there.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const types = { "nav-forward": "page-forward", "nav-back": "page-back", default: "none" };
  return (
    <ViewTransition enter={types} exit={types} default="none">
      {children}
    </ViewTransition>
  );
}
