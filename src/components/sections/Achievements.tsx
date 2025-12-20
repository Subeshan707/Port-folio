"use client";
import React from "react";
import { Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { Trophy, Award } from "lucide-react";

export function Achievements() {
    return (
        <section className="py-24 bg-gradient-to-b from-charcoal/20 to-obsidian border-y border-steel/5">
            <div className="container mx-auto px-6">
                <SectionHeading number="4">Operational Milestones</SectionHeading>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {RESUME_DATA.achievements.map((ach, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className="relative pl-8 border-l-2 border-steel/10 hover:border-neon-blue transition-colors group py-2"
                        >
                            <div className="absolute left-[-9px] top-6 w-4 h-4 rounded-full bg-obsidian border-2 border-steel/20 group-hover:border-neon-blue group-hover:bg-neon-blue/20 transition-all shadow-[0_0_10px_rgba(0,243,255,0)] group-hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]" />

                            <div className="flex items-start justify-between gap-4 mb-2">
                                <h3 className="text-2xl font-bold text-white group-hover:text-neon-blue transition-colors">
                                    {ach.title}
                                </h3>
                                {(ach.title.includes("Winner") || ach.title.includes("Achieved")) &&
                                    <Trophy size={20} className="text-yellow-500 shrink-0" />
                                }
                            </div>

                            <Paragraph className="text-steel/80 text-lg">
                                {ach.result}
                            </Paragraph>

                            {/* Abstract Impact Bar */}
                            <div className="mt-4 h-1 w-full bg-steel/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    className="h-full bg-gradient-to-r from-neon-blue/50 to-transparent"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
