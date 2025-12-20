"use client";
import React, { useRef } from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

function StoryBlock({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
            className="mb-12 md:mb-20 last:mb-0 relative pl-6 md:pl-0 border-l-2 md:border-l-0 border-neon-blue/20 md:border-none"
        >
            {children}
        </motion.div>
    )
}

export function About() {
    const containerRef = useRef(null);

    return (
        <section className="py-24 container mx-auto px-6 relative" ref={containerRef}>
            <SectionHeading number="1">The Engineering Narrative</SectionHeading>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Narrative Left Column */}
                <div className="lg:col-span-7 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-neon-blue/0 via-neon-blue/20 to-neon-blue/0 hidden md:block" />

                    <div className="md:pl-12">
                        <StoryBlock>
                            <CodeText className="mb-4 block text-xs tracking-widest uppercase text-steel/50">01 // The Approach</CodeText>
                            <H2 className="text-3xl md:text-4xl mb-6 text-white leading-tight">
                                Deconstruct. <span className="text-neon-blue">Architect.</span> Solve.
                            </H2>
                            <Paragraph className="text-lg md:text-xl leading-relaxed text-steel/90">
                                Engineering is about clarity in chaos. I approach every problem by deconstructing it into its atomic constraints.
                                It's not just about writing code; it's about understanding the core friction and designing a solution that eliminates it.
                            </Paragraph>
                        </StoryBlock>

                        <StoryBlock delay={0.2}>
                            <CodeText className="mb-4 block text-xs tracking-widest uppercase text-steel/50">02 // System Design</CodeText>
                            <H2 className="text-3xl md:text-4xl mb-6 text-white leading-tight">
                                Beyond Scripts to <span className="text-neon-blue">Ecosystems.</span>
                            </H2>
                            <Paragraph className="text-lg md:text-xl leading-relaxed text-steel/90">
                                I don't just build features; I engineer systems. Whether it's architecting a
                                <strong> quantum-inspired neural network </strong>
                                or a <strong> distributed campus platform serving 3000+ users</strong>,
                                I prioritize scalability, security (AES-256), and maintainable patterns over quick fixes.
                            </Paragraph>
                        </StoryBlock>

                        <StoryBlock delay={0.4}>
                            <CodeText className="mb-4 block text-xs tracking-widest uppercase text-steel/50">03 // Verified Impact</CodeText>
                            <H2 className="text-3xl md:text-4xl mb-6 text-white leading-tight">
                                Code Validated by <span className="text-neon-blue">Metrics.</span>
                            </H2>
                            <Paragraph className="text-lg md:text-xl leading-relaxed text-steel/90">
                                Intuition is good, data is better. My work is defined by measurable impact:
                                <span className="text-white"> 90% reduction in manual workload</span>,
                                <span className="text-white"> 77.64% mAP accuracy</span>, and
                                <span className="text-white"> sub-second latency</span>.
                                If it doesn't perform, it's not finished.
                            </Paragraph>
                        </StoryBlock>
                    </div>
                </div>

                {/* Right Column: Interactive/Visual Context */}
                <div className="lg:col-span-5 space-y-8 sticky top-32 h-fit">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <Card className="border-neon-blue/20 bg-obsidian/80 backdrop-blur-md relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-50 text-neon-blue">
                                <Cpu className="w-12 h-12 stroke-[1px]" />
                                {/* Note: Cpu icon needs import, assuming standard lucide usage or I'll fix if missing import */}
                            </div>

                            <div className="relative z-10">
                                <CodeText className="text-xs uppercase tracking-widest mb-6 block text-steel">// Core Foundation</CodeText>
                                <div className="space-y-6">
                                    {RESUME_DATA.education.map((edu, idx) => (
                                        <div key={idx} className="relative pl-6 border-l border-steel/20 group-hover:border-neon-blue/40 transition-colors">
                                            <div className="absolute left-0 top-1 w-2 h-2 -translate-x-[5px] rounded-full bg-obsidian border border-neon-blue group-hover:bg-neon-blue transition-colors" />
                                            <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                                            <p className="text-steel text-sm mb-2">{edu.school}</p>
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {edu.details.filter(d => d.includes("CGPA") || d.includes("Percentage")).map((d, i) => (
                                                    <span key={i} className="text-xs font-code px-2 py-1 rounded bg-neon-blue/5 text-neon-blue border border-neon-blue/10">
                                                        {d}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// Importing icons locally to avoid error if they were not in the import list
function Cpu(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="16" height="16" x="4" y="4" rx="2" />
            <rect width="6" height="6" x="9" y="9" rx="1" />
            <path d="M15 2v2" />
            <path d="M15 20v2" />
            <path d="M2 15h2" />
            <path d="M2 9h2" />
            <path d="M20 15h2" />
            <path d="M20 9h2" />
            <path d="M9 2v2" />
            <path d="M9 20v2" />
        </svg>
    )
}
