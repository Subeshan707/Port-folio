import { profile } from "@/lib/data";
import { Container } from "@/components/ui";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink py-20 text-paper sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="text-sm font-semibold text-orange-400">Contact</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Get in touch</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/70">
            Have an idea, an internship or a hackathon team? Send a message or email me directly. I usually reply within a day or two.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block break-all text-xl font-medium text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-orange-400 sm:text-2xl"
          >
            {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <CopyEmail email={profile.email} />
            {profile.resume && (
              <a
                href={profile.resume}
                className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-white/10"
              >
                Résumé
              </a>
            )}
          </div>
        </div>

        <div data-reveal style={{ "--delay": 1 } as React.CSSProperties} className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
