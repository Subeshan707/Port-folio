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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    {RESUME_DATA.achievements.map((ach, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-charcoal/40 border border-steel/10 hover:border-neon-blue/50 p-6 rounded-xl group transition-all hover:bg-charcoal/60 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-neon-blue">
                                {(ach.title.includes("Winner") || ach.title.includes("Achieved")) ? (
                                    <Trophy size={64} />
                                ) : (
                                    <Award size={64} />
                                )}
                            </div>

                            <div className="flex items-start justify-between gap-4 mb-4 relative z-10">
                                <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors pr-8">
                                    {ach.title}
                                </h3>
                            </div>

                            <Paragraph className="text-steel/80 text-sm md:text-base relative z-10 mb-4">
                                {ach.result}
                            </Paragraph>

                            {/* Stat Highlight if numbers present */}
                            {ach.result.match(/\d+%/) && (
                                <div className="mt-auto pt-4 border-t border-white/5">
                                    <span className="text-2xl font-bold text-neon-blue font-code">
                                        {ach.result.match(/(\d+(?:\.\d+)?%)/)?.[0]}
                                    </span>
                                    <span className="text-xs text-steel uppercase ml-2 tracking-wider">Impact</span>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
