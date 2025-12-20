
import React from "react";
import { CodeText, Paragraph } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-charcoal/30 border-t border-white/5 py-12 mt-20">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <CodeText className="text-lg font-bold text-white block mb-2">
                        {RESUME_DATA.profile.name}
                    </CodeText>
                    <Paragraph className="text-sm">
                        Built with Next.js, Tailwind, & Framer Motion.
                    </Paragraph>
                </div>

                <div className="flex items-center gap-6">
                    <a href={`https://${RESUME_DATA.profile.github}`} target="_blank" rel="noopener noreferrer" className="text-steel hover:text-neon-blue transition-colors">
                        <Github size={20} />
                    </a>
                    <a href={`https://${RESUME_DATA.profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-steel hover:text-neon-blue transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${RESUME_DATA.profile.email}`} className="text-steel hover:text-neon-blue transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
