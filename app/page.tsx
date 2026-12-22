import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import Marquee from "@/components/Marquee";
import Journey from "@/components/Journey";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import { getRepoCount } from "@/lib/github";

export default async function Home() {
  // Cached for a day (see lib/github.ts), so the page stays static and fast
  const repoCount = await getRepoCount();

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Manifesto repoCount={repoCount} />
        <Work repoCount={repoCount} />
        <Marquee />
        <Journey />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
