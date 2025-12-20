"use client";
import React from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { ExternalLink, Layers, Cpu, Database, ArrowUpRight, Github } from "lucide-react";

export function Projects() {
    return (
        <section className="py-32 bg-charcoal/20 relative z-10" id="projects">
            <div className="container mx-auto px-6">
                <SectionHeading number="2">Mission Logs / Case Studies</SectionHeading>

                <div className="space-y-32">
                    {RESUME_DATA.projects.map((project, idx) => (
                        <div key={idx} className="group">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7 }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
                            >
                                {/* Left: Context & Story */}
                                <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="h-[1px] w-12 bg-neon-blue/50" />
                                        <CodeText className="text-neon-blue uppercase tracking-widest text-xs">
                                            {project.event}
                                        </CodeText>
                                    </div>

                                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight group-hover:text-neon-blue transition-colors duration-500">
                                        {project.title}
                                    </h3>

                                    <div className="mb-8">
                                        <h4 className="text-steel/60 uppercase tracking-widest text-xs mb-3 font-code">Problem & Approach</h4>
                                        <Paragraph className="text-lg">
                                            {project.description}
                                        </Paragraph>
                                    </div>

                                    {/* Metrics Grid */}
                                    {project.metrics && (
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                                            {project.metrics.map((metric, i) => (
                                                <div key={i} className="border-l-2 border-steel/10 pl-4">
                                                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">{metric.value}</div>
                                                    <div className="text-xs text-steel uppercase tracking-wider font-code">{metric.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex flex-wrap gap-4 mt-4">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-neon-blue/10 border border-neon-blue/20 rounded-lg text-neon-blue hover:bg-neon-blue hover:text-obsidian transition-all duration-300 font-code text-sm uppercase tracking-wider font-bold"
                                        >
                                            <Github size={18} />
                                            View Source
                                        </a>
                                        {/* Optional Demo Link if available in future data */}
                                    </div>
                                </div>

                                {/* Right: Tech Stack & Architecture Visualization (Abstract) */}
                                <div className="lg:col-span-7 order-1 lg:order-2">
                                    <Card className="h-full bg-obsidian border-steel/10 p-8 md:p-12 relative overflow-hidden group-hover:border-neon-blue/30 transition-colors duration-500">

                                        {/* Abstract Decorative Elements representing System Architecture */}
                                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                                        <div className="relative z-10 grid grid-cols-2 gap-8 h-full content-center">
                                            <div className="space-y-4">
                                                <div className="text-xs text-steel/50 uppercase tracking-widest font-code mb-4 border-b border-steel/10 pb-2">Core Stack</div>
                                                {project.technologies.slice(0, 4).map((tech, tIdx) => (
                                                    <div key={tIdx} className="flex items-center gap-3 text-steel group-hover:text-white transition-colors">
                                                        <div className={`w-2 h-2 rounded-full ${tIdx === 0 ? 'bg-neon-blue' : 'bg-steel/50'}`} />
                                                        <span className="font-mono text-sm">{tech}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="space-y-4">
                                                <div className="text-xs text-steel/50 uppercase tracking-widest font-code mb-4 border-b border-steel/10 pb-2">Supporting/Tools</div>
                                                {project.technologies.slice(4).map((tech, tIdx) => (
                                                    <div key={tIdx} className="flex items-center gap-3 text-steel group-hover:text-white transition-colors">
                                                        <div className="w-2 h-2 rounded-full bg-steel/30" />
                                                        <span className="font-mono text-sm">{tech}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Overlay Icon */}
                                        <div className="absolute bottom-6 right-6 text-neon-blue/10 group-hover:text-neon-blue/20 transition-colors duration-500 transform group-hover:scale-110">
                                            {idx % 2 === 0 ? <Cpu size={120} /> : <Database size={120} />}
                                        </div>
                                    </Card>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
