"use client";
import React, { useEffect, useState } from "react";
import { H2, Paragraph, SectionHeading } from "@/components/ui/Typography";
import { motion } from "framer-motion";
import { GitCommit, GitBranch, Github as GithubIcon, Star } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";

export function GitHubSection() {
    return (
        <section className="py-24 container mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
                <h2 className="font-pl text-2xl md:text-3xl font-bold text-white mb-4">
                    Living Engineering Footprint
                </h2>
                <p className="text-steel max-w-2xl">
                    My code doesn't just sit in repositories; it evolves.
                    Explore the active experimentation lab where hypothesis meets implementation.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {/* This would ideally fetch real data structure, using projects as proxy for "Featured Repos" */}
                {RESUME_DATA.projects.slice(0, 3).map((repo, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="h-full"
                    >
                        <Card className="h-full bg-obsidian border-steel/10 hover:border-white/20 p-6 flex flex-col">
                            <div className="flex items-center justify-between mb-4 text-steel">
                                <div className="flex items-center gap-2">
                                    <GitBranch size={16} />
                                    <span className="font-code text-xs">master</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Star size={14} className="text-yellow-500" />
                                    <span className="font-code text-xs">12</span> {/* Placeholder stars */}
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-white mb-2 underline decoration-neon-blue/0 group-hover:decoration-neon-blue/100 transition-all underline-offset-4">
                                {repo.title.split('-')[0].trim()}
                            </h3>
                            <p className="text-steel/70 text-sm mb-6 flex-grow line-clamp-3">
                                {repo.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-neon-blue" />
                                    <span className="text-xs text-steel font-code">{repo.technologies[0]}</span>
                                </div>
                                <a href={repo.link} target="_blank" className="text-white hover:text-neon-blue transition-colors">
                                    <GithubIcon size={18} />
                                </a>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <a
                    href={`https://${RESUME_DATA.profile.github}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-neon-blue hover:text-white transition-colors border-b border-neon-blue/30 pb-0.5"
                >
                    <GitCommit size={16} />
                    <span>View exact commit history on GitHub</span>
                </a>
            </div>
        </section>
    );
}
