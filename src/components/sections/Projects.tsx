"use client";
import React, { useState } from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Cpu, Database, Command, Terminal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function Projects() {
    const [activeIdx, setActiveIdx] = useState<number | null>(0);

    return (
        <section className="py-24 bg-charcoal/20 relative z-10" id="projects">
            <div className="container mx-auto px-4 sm:px-6">
                <SectionHeading number="2">Mission Logs / Case Studies</SectionHeading>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-12 flex flex-col gap-4"
                >
                    {RESUME_DATA.projects.map((project, idx) => (
                        <motion.div key={idx} variants={fadeInUp}>
                            <ProjectItem
                                project={project}
                                isOpen={activeIdx === idx}
                                onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                                index={idx}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function ProjectItem({ project, isOpen, onClick, index }: { project: any, isOpen: boolean, onClick: () => void, index: number }) {
    return (
        <motion.div
            initial={false}
            animate={{ backgroundColor: isOpen ? "rgba(10, 10, 15, 0.8)" : "rgba(18, 18, 26, 0.4)" }}
            className={`border rounded-xl transition-colors duration-500 overflow-hidden ${isOpen ? 'border-neon-blue/40 shadow-[0_0_30px_rgba(0,243,255,0.05)]' : 'border-steel/10 hover:border-steel/30'}`}
        >
            {/* Header / Trigger */}
            <button
                onClick={onClick}
                className="w-full flex flex-col sm:flex-row sm:items-center justify-between p-5 md:p-8 text-left group focus:outline-none gap-4 sm:gap-0"
            >
                <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                    <span className={`font-code text-sm md:text-base pt-1 sm:pt-0 ${isOpen ? 'text-neon-blue' : 'text-steel/40'}`}>
                        0{index + 1}
                    </span>
                    <div>
                        <h3 className={`text-lg sm:text-xl md:text-2xl font-bold transition-colors leading-tight ${isOpen ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                            {project.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs md:text-sm text-steel/60 font-code">
                            <span className="uppercase tracking-widest">{project.event}</span>
                            {!isOpen && <span className="hidden sm:inline-block opacity-50">•</span>}
                            {!isOpen && <span className="hidden sm:inline-block opacity-50">{project.period}</span>}
                        </div>
                    </div>
                </div>

                <div className={`self-end sm:self-auto p-2 rounded-full border transition-all duration-300 ${isOpen ? 'bg-neon-blue/10 border-neon-blue text-neon-blue' : 'bg-transparent border-steel/20 text-steel group-hover:border-white/40 group-hover:text-white'}`}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
            </button>

            {/* Expanded Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <div className="px-5 md:px-8 pb-8 pt-0 border-t border-white/5">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 pt-6 md:pt-8">

                                {/* Left: Description & Metrics */}
                                <div className="lg:col-span-7 space-y-6 md:space-y-8">
                                    <div>
                                        <CodeText className="block mb-4 text-xs tracking-widest text-steel/50">MISSION BRIEF</CodeText>
                                        <Paragraph className="text-sm md:text-lg text-steel/90 leading-relaxed">
                                            {project.description}
                                        </Paragraph>
                                    </div>

                                    {project.metrics && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {project.metrics.map((metric: any, i: number) => (
                                                <div key={i} className="p-4 rounded-lg bg-obsidian border border-steel/10">
                                                    <div className="text-xl md:text-2xl font-bold text-white mb-1">{metric.value}</div>
                                                    <div className="text-[10px] md:text-xs text-steel uppercase tracking-wider font-code opacity-70">{metric.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex flex-wrap gap-4 pt-4">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-neon-blue text-obsidian px-6 py-3 rounded font-bold font-code text-sm hover:bg-white transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                                        >
                                            <ExternalLink size={18} /> View Code
                                        </a>
                                    </div>
                                </div>

                                {/* Right: Tech Stack Visualization */}
                                <div className="lg:col-span-5">
                                    <div className="bg-obsidian rounded-xl border border-steel/10 p-5 md:p-6 relative overflow-hidden">
                                        <CodeText className="block mb-6 text-xs tracking-widest text-steel/50">SYSTEM ARCHITECTURE</CodeText>

                                        <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                                            {project.technologies.map((tech: string, i: number) => (
                                                <span key={i} className="px-3 py-1.5 rounded bg-charcoal text-xs text-steel border border-steel/10 font-mono">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="h-[1px] w-full bg-steel/10 my-6" />

                                        <div className="flex items-center justify-between text-steel/40 text-xs font-mono uppercase">
                                            <div className="flex items-center gap-2">
                                                <Terminal size={14} /> Output
                                            </div>
                                            <div>Verified</div>
                                        </div>

                                        {/* Abstract BG Decoration */}
                                        <div className="absolute right-[-20px] bottom-[-20px] opacity-5 text-neon-blue">
                                            {index % 2 === 0 ? <Cpu size={140} /> : <Database size={140} />}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
