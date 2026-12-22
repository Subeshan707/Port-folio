import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageTransition>
      <NotFoundView />
    </PageTransition>
  );
}
