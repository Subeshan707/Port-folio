"use client";
import React, { useEffect, useState } from "react";
import { H1, H2, Paragraph, CodeText } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Terminal, Cpu, Database } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import ParticleBackground from "@/components/ui/ParticleBackground";
import { TextReveal, CharReveal } from "@/components/ui/TextReveal";

export function Hero() {
    const [mounted, setMounted] = useState(false);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden pt-20">
            {/* Immersive Background */}
            <ParticleBackground />
            <motion.div
                style={{ y: y1 }}
                className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none z-0"
            />

            <div className="container mx-auto max-w-5xl z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-neon-blue/5 border border-neon-blue/20 backdrop-blur-sm hover:bg-neon-blue/10 transition-colors cursor-default group">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
                        </span>
                        <CodeText className="text-xs tracking-widest text-neon-blue/80 group-hover:text-neon-blue transition-colors">
                            SYSTEM ONLINE // READY FOR DEPLOYMENT
                        </CodeText>
                    </div>
                </motion.div>

                <div className="space-y-6 mb-12">
                    <H1 className="mb-2 leading-tight">
                        <span className="block text-steel text-2xl md:text-3xl font-light mb-2">Hello, I'm</span>
                        <CharReveal className="block text-neon-blue" delay={0.2}>
                            {RESUME_DATA.profile.name}
                        </CharReveal>
                    </H1>

                    <H2 className="text-white/90 max-w-3xl text-3xl md:text-5xl font-bold leading-tight">
                        <TextReveal delay={0.8}>
                            I build intelligent systems avoiding hype.
                        </TextReveal>
                    </H2>

                    <div className="max-w-2xl">
                        <div className="font-pl text-lg md:text-xl text-steel/80 leading-relaxed">
                            <TextReveal delay={1.5}>
                                Engineering scalable AI solutions, computer vision pipelines, and full-stack applications.
                                Transforming complex problems into production-grade software.
                            </TextReveal>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.2 }}
                    className="flex flex-col sm:flex-row gap-5"
                >
                    <Button
                        size="lg"
                        className="group relative overflow-hidden"
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <span className="relative z-10 flex items-center">
                            View Case Studies <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        className="group"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <Terminal className="mr-2 w-4 h-4 text-neon-blue group-hover:text-white transition-colors" />
                        Initiate Contact
                    </Button>
                </motion.div>

                {/* Tech Stack Indicators */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    className="mt-16 flex gap-8 text-steel/40"
                >
                    <div className="flex items-center gap-2 hover:text-neon-blue/60 transition-colors duration-300">
                        <Cpu size={20} /> <span className="text-xs font-mono uppercase tracking-widest">AI Engineering</span>
                    </div>
                    <div className="flex items-center gap-2 hover:text-neon-blue/60 transition-colors duration-300">
                        <Database size={20} /> <span className="text-xs font-mono uppercase tracking-widest">System Architecture</span>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-steel/30 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-neon-blue/50 to-transparent animate-pulse" />
                <CodeText className="text-[10px] tracking-[0.2em] uppercase opacity-70">Scroll to Explore</CodeText>
            </motion.div>
        </section>
    );
}
