import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import Activity from "@/components/Activity";
import Marquee from "@/components/Marquee";
import Journey from "@/components/Journey";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import { getGitHubStats } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";

export default async function Home() {
  // Both are cached for a day (see lib/), so the page stays static and fast
  const [github, leetcode] = await Promise.all([getGitHubStats(), getLeetCodeStats()]);

  return (
    <main id="main">
      <Hero />
      <Manifesto repoCount={github.publicRepos} />
      <Work repoCount={github.publicRepos} />
      <Activity github={github} leetcode={leetcode} />
      <Marquee />
      <Journey />
      <Certifications />
      <Contact />
    </main>
  );
}
