import Image from "next/image";
import { about, profile, stats } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui";

export default function About({ repoCount }: { repoCount: number }) {
  const liveStats = stats.map((s) => (s.id === "repos" ? { ...s, value: repoCount } : s));

  return (
    <section id="about" className="border-b border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="About" title="About me" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            {profile.photo && (
              <div className="relative mb-6 aspect-square w-32 overflow-hidden rounded-full border border-line">
                <Image src={profile.photo} alt={profile.name} fill sizes="128px" className="object-cover" />
              </div>
            )}
            <p className="text-lg leading-relaxed text-ink/80">{about}</p>
            <p className="mt-4 text-sm text-muted">{profile.education}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {liveStats.map((s, i) => (
              <li
                key={s.label}
                data-reveal
                style={{ "--delay": i } as React.CSSProperties}
                className="rounded-xl border border-line bg-white px-5 py-4"
              >
                <p className="text-3xl font-semibold tracking-tight text-ink">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
