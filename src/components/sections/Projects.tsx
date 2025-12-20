
"use client";
import React from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { ExternalLink, Layers, Cpu, Database } from "lucide-react";

export function Projects() {
    return (
        <section className="py-20 bg-charcoal/20">
            <div className="container mx-auto px-6">
                <SectionHeading number="2">Engineering Case Studies</SectionHeading>

                <div className="space-y-16">
                    {RESUME_DATA.projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-steel/10 hover:border-neon-blue/20 transition-all duration-500 overflow-hidden bg-obsidian group">
                                {/* Visual/Type Indicator (Abstract Representation) */}
                                <div className="lg:col-span-1 hidden lg:flex flex-col items-center justify-start py-4">
                                    <div className="h-full w-[1px] bg-gradient-to-b from-neon-blue/50 to-transparent" />
                                    <div className="p-2 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue mt-[-1px]">
                                        {idx % 2 === 0 ? <Cpu size={20} /> : <Database size={20} />}
                                    </div>
                                </div>

                                <div className="lg:col-span-11 py-2">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                                        <div>
                                            <CodeText className="text-neon-blue block mb-2 text-xs uppercase tracking-widest">
                                                {project.event}
                                            </CodeText>
                                            <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-neon-blue transition-colors">
                                                {project.title}
                                            </h3>
                                        </div>
                                        <span className="font-code text-steel text-sm border border-steel/20 px-3 py-1 rounded">
                                            {project.period}
                                        </span>
                                    </div>

                                    <Paragraph className="mb-6 text-steel/80 max-w-4xl">
                                        {project.description}
                                    </Paragraph>

                                    {/* Tech & Data Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-white/5">
                                        <div>
                                            <CodeText className="text-white block mb-3 text-xs">// Technologies</CodeText>
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.map((tech) => (
                                                    <span key={tech} className="px-2 py-1 bg-charcoal rounded text-xs text-steel border border-white/5 font-code hover:border-neon-blue/30 transition-colors">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Metrics Highlight - Parse logic could be added here if structured data existed, 
                             for now visualized by highlighting numbers in text logic or abstract */}
                                        <div>
                                            <CodeText className="text-white block mb-3 text-xs">// Impact Area</CodeText>
                                            <div className="flex items-center gap-3 text-sm text-steel">
                                                <Layers size={16} className="text-neon-blue" />
                                                <span>Real-time Inference</span>
                                                <div className="h-1 w-1 bg-gray-500 rounded-full" />
                                                <span>Optimization</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
