"use client";
import React, { useState } from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { RESUME_DATA } from "@/data/resume";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ExternalLink, ShieldCheck, X, ZoomIn, Award, BookOpen, Code } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Define structured types based on the new data structure
type FeaturedCert = typeof RESUME_DATA.certifications.featured[0];
type LearningProvider = typeof RESUME_DATA.certifications.learning[0];

export function Certificates() {
    const [selectedCert, setSelectedCert] = useState<FeaturedCert | null>(null);

    return (
        <section className="py-24 relative overflow-hidden" id="certifications">
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <SectionHeading number="3.5">Verified Credentials</SectionHeading>

                {/* TIER 1: Featured Certificates (Grid of Cards) */}
                <div className="mb-20">
                    <H2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
                        <Award className="text-neon-blue" /> Industry & Government Credentials
                    </H2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {RESUME_DATA.certifications.featured.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-obsidian/40 border border-steel/10 rounded-xl overflow-hidden group hover:border-neon-blue/30 transition-all hover:shadow-[0_0_30px_rgba(0,243,255,0.05)] cursor-pointer flex flex-col"
                                onClick={() => setSelectedCert(cert)}
                            >
                                <div className="relative h-40 bg-charcoal overflow-hidden border-b border-steel/10">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                            <ZoomIn className="text-neon-blue" size={18} />
                                        </div>
                                    </div>
                                    <div className="absolute top-3 right-3 bg-obsidian/90 backdrop-blur border border-neon-blue/20 text-neon-blue text-[10px] font-code px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                                        <ShieldCheck size={10} /> Verified
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-1">
                                    <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors mb-1 leading-snug">
                                        {cert.title}
                                    </h3>
                                    <div className="text-xs text-steel mb-3 font-medium">{cert.issuer}</div>

                                    <div className="flex flex-wrap gap-1.5 mt-auto">
                                        {cert.highlights.map((highlight, i) => (
                                            <span key={i} className="text-[10px] font-code px-1.5 py-0.5 rounded bg-charcoal text-steel/80 border border-steel/10">
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* TIER 2: Professional Learning (Compact Cards) */}
                    <div>
                        <H2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
                            <BookOpen className="text-green-400" size={24} /> Professional Learning
                        </H2>
                        <div className="space-y-4">
                            {RESUME_DATA.certifications.learning.map((provider, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-5 bg-charcoal/20 border border-steel/10 rounded-lg hover:border-steel/30 transition-colors"
                                >
                                    <h4 className="text-white font-bold mb-2 text-sm uppercase tracking-wider text-neon-blue/80">
                                        {provider.provider}
                                    </h4>
                                    <ul className="space-y-1">
                                        {provider.courses.map((course, cIdx) => (
                                            <li key={cIdx} className="flex items-start gap-2 text-steel/80 text-sm">
                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-steel/50 shrink-0" />
                                                {course}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* TIER 3: Competitive Practice (Minimal List) */}
                    <div>
                        <H2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
                            <Code className="text-purple-400" size={24} /> Skill Validation
                        </H2>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-obsidian border border-steel/10 rounded-xl p-6 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                            <ul className="space-y-4 relative z-10">
                                {RESUME_DATA.certifications.competitive.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-steel/90">
                                        <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 text-sm font-bold font-code">
                                            0{idx + 1}
                                        </div>
                                        <span className="text-sm md:text-base">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <div className="text-xs text-steel/50 font-code mb-2">VALIDATED PLATFORMS</div>
                                <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                    {/* Simple text representation of logos to avoid image dep */}
                                    <span className="font-bold text-white">SkillRack</span>
                                    <span className="font-bold text-white">LeetCode</span>
                                    <span className="font-bold text-white">HackerRank</span>
                                    <span className="font-bold text-white">Unstop</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-obsidian border border-white/10 w-full max-w-3xl overflow-hidden rounded-xl relative shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedCert(null)}
                                className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-white/10 text-white rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="bg-charcoal/50 p-4 md:p-6 flex items-center justify-center md:w-1/2 border-b md:border-b-0 md:border-r border-white/5 shrink-0">
                                <img
                                    src={selectedCert.image}
                                    alt={selectedCert.title}
                                    className="w-full h-auto shadow-lg rounded max-h-[200px] md:max-h-[300px] object-contain"
                                />
                            </div>

                            <div className="p-5 md:p-8 flex flex-col md:w-1/2 overflow-y-auto">
                                <div className="mb-6">
                                    <div className="text-neon-blue font-code text-xs uppercase tracking-widest mb-2">Verified Credential</div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{selectedCert.title}</h3>
                                    <p className="text-sm text-steel font-medium mb-4">{selectedCert.issuer} • {selectedCert.period}</p>
                                    <Paragraph className="text-sm text-steel/80 mb-6">
                                        {selectedCert.description}
                                    </Paragraph>

                                    <div className="flex flex-wrap gap-2">
                                        {selectedCert.highlights.map((h, i) => (
                                            <span key={i} className="text-[10px] uppercase tracking-wider font-code px-2 py-1 rounded bg-white/5 text-white/70 border border-white/10">
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/5">
                                    <a href={selectedCert.image} download target="_blank">
                                        <Button className="w-full gap-2" size="sm">
                                            <Download size={16} /> Download Certificate
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
