
"use client";
import React from "react";
import { SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";

export function Skills() {
    const categories = [
        { name: "Programming", items: RESUME_DATA.skills.programming },
        { name: "AI & Data Science", items: RESUME_DATA.skills.ai_ml },
        { name: "Web & Mobile", items: RESUME_DATA.skills.web_mobile },
        { name: "Tools & DevOps", items: RESUME_DATA.skills.tools },
        { name: "Databases", items: RESUME_DATA.skills.databases },
        { name: "Specialized", items: RESUME_DATA.skills.specialized },
    ];

    return (
        <section className="py-20 container mx-auto px-6">
            <SectionHeading number="3">System Architecture (Skills)</SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat, idx) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                    >
                        <Card className="h-full border-t-2 border-t-neon-blue/20 bg-charcoal/40 hover:bg-charcoal/80 transition-all">
                            <CodeText className="text-lg font-bold text-white mb-4 block border-b border-white/5 pb-2">
                                {cat.name}
                            </CodeText>
                            <div className="flex flex-wrap gap-2">
                                {cat.items.map((skill) => (
                                    <div key={skill} className="bg-obsidian border border-steel/20 px-3 py-1.5 rounded text-sm text-steel font-code hover:text-neon-blue hover:border-neon-blue/40 transition-colors cursor-default">
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
