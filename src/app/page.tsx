
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Achievements } from "@/components/sections/Achievements";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ResumeSection } from "@/components/sections/ResumeSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian selection:bg-neon-blue/30 selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <div id="about" className="scroll-mt-20">
        <About />
      </div>
      <div id="projects" className="scroll-mt-20">
        <Projects />
      </div>
      <div id="skills" className="scroll-mt-20">
        <Skills />
      </div>
      <div id="certifications" className="scroll-mt-20">
        <Certificates />
      </div>
      <div id="achievements" className="scroll-mt-20">
        <Achievements />
      </div>
      <div id="resume-section" className="scroll-mt-20">
        <ResumeSection />
      </div>
      <div id="github-section" className="scroll-mt-20">
        <GitHubSection />
      </div>
      <div id="contact" className="scroll-mt-20">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
