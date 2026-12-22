import { journey } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui";

export default function Experience() {
  return (
    <section id="path" className="border-b border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Experience" title="Education, work and hackathons" />
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {journey.map((m) => (
            <li key={m.title} data-reveal className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <p className="text-sm font-medium text-muted">{m.when}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">{m.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-signal">{m.org}</p>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
