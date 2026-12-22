import Link from "next/link";
import { Container, buttonPrimary, buttonSecondary } from "@/components/ui";

export default function NotFoundView() {
  return (
    <main id="main" className="py-24 sm:py-32">
      <Container>
        <div className="animate-rise max-w-xl">
          <p className="text-sm font-semibold text-signal">404 error</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Page not found</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            The page you were looking for doesn&apos;t exist or has moved. The projects and notes are still here.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" transitionTypes={["nav-back"]} className={buttonPrimary}>
              Back to home
            </Link>
            <Link href="/#work" transitionTypes={["nav-back"]} className={buttonSecondary}>
              View projects
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
