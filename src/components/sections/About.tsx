
"use client";
import React from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";

export function About() {
    return (
        <section className="py-20 container mx-auto px-6 relative">
            <SectionHeading number="1">Professional Identity</SectionHeading>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Summary */}
                <div className="lg:col-span-2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <H2 className="text-white mb-6">System Builder & <span className="text-neon-blue">Problem Solver</span>.</H2>
                        <Paragraph className="mb-6">
                            {RESUME_DATA.profile.summary}
                        </Paragraph>
                        <Paragraph>
                            I don't just write code; I design systems. From quantum-inspired algorithms to full-stack campus platforms,
                            my focus is on creating scalable, secure, and measured software solutions that solve real-world problems.
                        </Paragraph>
                    </motion.div>
                </div>

                {/* Side Stats/Education */}
                <div className="space-y-6">
                    <Card hoverEffect>
                        <CodeText className="text-steel block mb-4">// Education</CodeText>
                        {RESUME_DATA.education.map((edu, idx) => (
                            <div key={idx} className="mb-6 last:mb-0 border-l-2 border-steel/20 pl-4">
                                <h3 className="text-white font-bold">{edu.degree}</h3>
                                <p className="text-steel text-sm mb-1">{edu.school}</p>
                                <p className="text-neon-blue text-xs font-code">{edu.period}</p>
                                {edu.details.map((d, i) => <p key={i} className="text-steel/70 text-xs mt-1">• {d}</p>)}
                            </div>
                        ))}
                    </Card>

                    <Card hoverEffect>
                        <CodeText className="text-steel block mb-4">// Languages</CodeText>
                        <div className="flex flex-wrap gap-2">
                            {RESUME_DATA.languages.map((lang, idx) => (
                                <div key={idx} className="px-3 py-1 bg-charcoal border border-steel/20 rounded text-sm text-steel">
                                    <span className="text-white font-medium">{lang.language}:</span> {lang.level}
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
