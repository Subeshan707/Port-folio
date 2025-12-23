"use client";
import React from "react";
import { SectionHeading, CodeText } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { Download, GraduationCap, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ResumeSection() {
    return (
        <section className="py-24 container mx-auto px-4 sm:px-6 relative" id="resume">
            <SectionHeading number="5">The Engineering Journey</SectionHeading>

            <div className="max-w-4xl mx-auto relative pl-4 md:pl-0">
                {/* Timeline Line */}
                <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] bg-steel/20 md:-translate-x-1/2" />

                <div className="space-y-12">
                    {/* Education Entries */}
                    {RESUME_DATA.education.map((edu, idx) => (
                        <TimelineItem
                            key={`edu-${idx}`}
                            side={idx % 2 === 0 ? "left" : "right"}
                            icon={GraduationCap}
                            title={edu.degree}
                            subtitle={edu.school}
                            date={edu.period}
                            description={edu.details.join(" • ")}
                        />
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-16 relative z-10 text-center">
                    <a href="/resume.pdf" download="Subeshan_CV.pdf" className="w-full sm:w-auto">
                        <Button variant="primary" className="w-full sm:w-auto gap-2 group">
                            <Download size={16} className="group-hover:translate-y-1 transition-transform" />
                            Download Resume (PDF)
                        </Button>
                    </a>

                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                        <Button variant="outline" className="w-full sm:w-auto gap-2 group">
                            <FileText size={16} className="group-hover:scale-110 transition-transform" />
                            View Resume
                        </Button>
                    </a>
                </div>
            </div>
        </section>
    );
}

interface TimelineItemProps {
    side: "left" | "right";
    icon: React.ElementType;
    title: string;
    subtitle: string;
    date: string;
    description: string;
}

function TimelineItem({ side, icon: Icon, title, subtitle, date, description }: TimelineItemProps) {
    const isLeft = side === "left";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`relative flex flex-col md:flex-row items-start md:items-center md:gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
        >
            {/* Dot on Line - Mobile Position aligned left, Desktop center */}
            <div className="absolute left-[4px] md:left-1/2 w-4 h-4 rounded-full bg-obsidian border-2 border-neon-blue md:-translate-x-1/2 z-10 shadow-[0_0_10px_rgba(0,243,255,0.4)] mt-1.5 md:mt-0" />

            {/* Content Card */}
            <div className={`ml-8 md:ml-0 md:w-[45%] w-full ${isLeft ? "md:text-right" : "md:text-left"}`}>
                <div className="bg-charcoal/40 p-6 rounded-xl border border-steel/10 hover:border-neon-blue/30 transition-colors">
                    <div className={`flex items-center gap-2 mb-2 justify-start ${isLeft ? "md:justify-end" : "md:justify-start"}`}>
                        <CodeText className="text-xs">{date}</CodeText>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
                    <div className="text-neon-blue font-code text-sm mb-3">{subtitle}</div>
                    <p className="text-steel/70 text-sm">{description}</p>
                </div>
            </div>

            {/* Empty space for the other side (Desktop only) */}
            <div className="hidden md:block md:w-[45%]" />
        </motion.div>
    )
}
