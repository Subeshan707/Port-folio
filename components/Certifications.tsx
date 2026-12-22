import { certifications } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui";

export default function Certifications() {
  return (
    <section id="certs" className="border-b border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Certifications" title="Courses and certifications" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <li
              key={c.name}
              data-reveal
              style={{ "--delay": i % 3 } as React.CSSProperties}
              className="flex gap-4 rounded-xl border border-line bg-white p-5"
            >
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.accent }} aria-hidden />
              <div>
                <p className="text-sm text-muted">{c.issuer}</p>
                <p className="mt-1 font-medium leading-snug text-ink">{c.name}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
