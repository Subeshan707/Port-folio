import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import Activity from "@/components/Activity";
import Marquee from "@/components/Marquee";
import Journey from "@/components/Journey";
import Certifications from "@/components/Certifications";
import NotesList from "@/components/NotesList";
import Contact from "@/components/Contact";
import PageTransition from "@/components/PageTransition";
import JsonLd from "@/components/JsonLd";
import { getGitHubStats } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";
import { getContributions } from "@/lib/contributions";
import { notes } from "@/lib/notes";
import { profile, achievements, skillRows } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// Tells search engines who this site is about (shown in rich results / knowledge panels)
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.short,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description: profile.tagline,
  address: { "@type": "PostalAddress", addressLocality: "Puducherry", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sri Manakula Vinayagar Engineering College" },
  sameAs: [profile.github, profile.linkedin, profile.leetcode],
  knowsAbout: skillRows.flat().slice(0, 30),
  award: achievements.map((a) => `${a.name}: ${a.result}`),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${profile.name} — Portfolio`,
  url: siteUrl,
  author: { "@type": "Person", name: profile.name },
};

export default async function Home() {
  // All cached for a day (see lib/), so the page stays static and fast
  const [github, leetcode, contributions] = await Promise.all([getGitHubStats(), getLeetCodeStats(), getContributions()]);

  return (
    <PageTransition>
      <main id="main">
        <JsonLd data={person} />
        <JsonLd data={website} />
        <Hero />
        <Manifesto repoCount={github.publicRepos} />
        <Work repoCount={github.publicRepos} />
        <Activity github={github} leetcode={leetcode} contributions={contributions} />
        <Marquee />
        <Journey />
        <Certifications />
        <NotesList notes={notes} variant="teaser" />
        <Contact />
      </main>
    </PageTransition>
  );
}
