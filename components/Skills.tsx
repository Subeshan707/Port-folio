import { skillRows } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui";

const groups = [
  { title: "Web", items: skillRows[0] },
  { title: "AI & data", items: skillRows[1] },
  { title: "Mobile, cloud & tools", items: skillRows[2] },
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Skills" title="Tools I work with" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <div key={g.title} data-reveal style={{ "--delay": i } as React.CSSProperties} className="rounded-xl border border-line bg-white p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-paper px-2.5 py-1 text-sm text-ink/80">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
