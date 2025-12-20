"use client";
import React from "react";
import { H2, Paragraph, CodeText } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { RESUME_DATA } from "@/data/resume";
import { Mail, Linkedin, Github, FileText, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
    return (
        <section className="py-32 container mx-auto px-6 text-center relative overflow-hidden" id="contact">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-block mb-8 px-4 py-2 border border-neon-blue/30 rounded-full bg-neon-blue/5">
                        <CodeText className="text-neon-blue">System.exit(0) // Ready to Commit</CodeText>
                    </div>

                    <H2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                        Ready to Engineer <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white">Real Solutions?</span>
                    </H2>

                    <Paragraph className="mb-12 text-xl md:text-2xl text-steel/80">
                        I am currently looking for internship opportunities in Software Engineering and Machine Learning.
                        My curiosity is compiled, my stack is optimized, and I am ready to deploy.
                    </Paragraph>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-16">
                        <a href={`mailto:${RESUME_DATA.profile.email}`}>
                            <Button className="w-full h-14 text-lg gap-3 shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:shadow-[0_0_30px_rgba(0,243,255,0.4)]">
                                <Mail className="w-5 h-5" /> Initiate Handshake
                            </Button>
                        </a>
                        <a href={`https://${RESUME_DATA.profile.linkedin}`} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" className="w-full h-14 text-lg gap-3">
                                <Linkedin className="w-5 h-5" /> Network Protocol
                            </Button>
                        </a>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8 text-steel/60">
                        <a href={`https://${RESUME_DATA.profile.github}`} target="_blank" className="hover:text-neon-blue transition-colors flex items-center gap-2">
                            <Github size={20} /> <span className="font-code text-sm">GitHub</span>
                        </a>
                        <a href="/resume.pdf" className="hover:text-neon-blue transition-colors flex items-center gap-2">
                            <FileText size={20} /> <span className="font-code text-sm">Resume</span>
                        </a>
                        <div className="hover:text-neon-blue transition-colors flex items-center gap-2 cursor-pointer">
                            <Terminal size={20} /> <span className="font-code text-sm">Console</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
