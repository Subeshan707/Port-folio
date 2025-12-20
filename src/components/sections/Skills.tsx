"use client";
import React from "react";
import { SectionHeading, H2 } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { Database, Globe, Brain, Cpu, Terminal, Shield } from "lucide-react";

interface ArchitectureLayerProps {
    title: string;
    icon: React.ElementType;
    skills: string[];
    color?: string;
    delay?: number;
}

const ArchitectureLayer = ({ title, icon: Icon, skills, color = "text-white", delay = 0 }: ArchitectureLayerProps) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="relative p-8 border border-steel/10 bg-charcoal/20 rounded-2xl overflow-hidden group hover:border-neon-blue/20 transition-colors"
    >
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Icon size={120} />
        </div>

        <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className={`p-3 rounded-lg bg-obsidian border border-steel/20 ${color} shadow-lg`}>
                <Icon size={24} />
            </div>
            <H2 className="text-xl md:text-2xl font-bold">{title}</H2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 relative z-10">
            {skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2 text-steel/80 group-hover:text-white transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-blue/50" />
                    <span className="text-sm font-code">{skill}</span>
                </div>
            ))}
        </div>
    </motion.div>
);

export function Skills() {
    return (
        <section className="py-24 container mx-auto px-6 relative">
            <SectionHeading number="3">Technical Configuration</SectionHeading>

            <div className="max-w-6xl mx-auto space-y-8">

                {/* Core Logic Layer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ArchitectureLayer
                        title="Artificial Intelligence"
                        icon={Brain}
                        skills={RESUME_DATA.skills.ai_ml}
                        color="text-neon-blue"
                        delay={0.1}
                    />
                    <ArchitectureLayer
                        title="System Core"
                        icon={Globe}
                        skills={[...RESUME_DATA.skills.web_mobile, ...RESUME_DATA.skills.databases]}
                        color="text-purple-400"
                        delay={0.2}
                    />
                </div>

                {/* Infrastructure & Specialized */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ArchitectureLayer
                        title="Infrastructure"
                        icon={Terminal}
                        skills={RESUME_DATA.skills.tools}
                        color="text-green-400"
                        delay={0.3}
                    />
                    <ArchitectureLayer
                        title="Specialized Ops"
                        icon={Shield}
                        skills={RESUME_DATA.skills.specialized}
                        color="text-yellow-400"
                        delay={0.4}
                    />
                    <ArchitectureLayer
                        title="Languages"
                        icon={Cpu}
                        skills={RESUME_DATA.skills.programming}
                        color="text-pink-400"
                        delay={0.5}
                    />
                </div>
            </div>
        </section>
    );
}
