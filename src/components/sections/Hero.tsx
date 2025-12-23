"use client";
import React, { useEffect, useState } from "react";
import { H1, H2, Paragraph, CodeText } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Terminal, Cpu, Database } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import ParticleBackground from "@/components/ui/ParticleBackground";
import { TextReveal, CharReveal } from "@/components/ui/TextReveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function Hero() {
    const [mounted, setMounted] = useState(false);
    const { scrollY } = useScroll();

    // Parallax effects
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden pt-20">
            {/* Immersive Background */}
            <ParticleBackground />

            {/* Alive Background Blobs */}
            <motion.div
                style={{ y: y1 }}
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none z-0"
            />
            <motion.div
                style={{ y: y2 }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
                className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0"
            />

            <div className="container mx-auto max-w-5xl z-10 relative">
                {/* System Status Line */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 flex items-center gap-3"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neon-blue/5 border border-neon-blue/20 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
                        </span>
                        <CodeText className="text-[10px] tracking-widest text-neon-blue font-bold uppercase">
                            System Online
                        </CodeText>
                    </div>
                    <div className="h-[1px] w-12 bg-neon-blue/20" />
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6 mb-12"
                >
                    <div className="overflow-hidden">
                        <H1 className="mb-2 leading-tight">
                            <span className="block text-steel text-2xl md:text-3xl font-light mb-2">Hello, I'm</span>
                            <CharReveal className="block text-neon-blue drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]" delay={0.2}>
                                {RESUME_DATA.profile.name}
                            </CharReveal>
                        </H1>
                    </div>

                    <div className="min-h-[90px] md:min-h-[120px]">
                        <H2 className="text-white/90 max-w-3xl text-3xl md:text-5xl font-bold leading-tight">
                            <TextReveal delay={1.0}>
                                I build intelligent systems avoiding hype.
                            </TextReveal>
                        </H2>
                    </div>

                    <motion.div variants={fadeInUp} className="max-w-2xl">
                        <Paragraph className="text-lg md:text-xl text-steel/80 leading-relaxed">
                            Engineering scalable AI solutions, computer vision pipelines, and full-stack applications.
                            Transforming complex problems into production-grade software.
                        </Paragraph>
                    </motion.div>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col sm:flex-row gap-5"
                >
                    <motion.div variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            size="lg"
                            className="w-full sm:w-auto group relative overflow-hidden bg-neon-blue text-obsidian hover:bg-white hover:text-obsidian transition-colors shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <span className="relative z-10 flex items-center font-bold">
                                View Case Studies <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Button>
                    </motion.div>

                    <motion.div variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto group border-steel/30 hover:border-neon-blue hover:text-neon-blue backdrop-blur-sm"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <Terminal className="mr-2 w-4 h-4 text-neon-blue group-hover:text-neon-blue" />
                            Initiate Contact
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Tech Stack Indicators */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    className="mt-16 flex gap-8 text-steel/40 items-center"
                >
                    <motion.div
                        whileHover={{ scale: 1.1, color: "rgba(0, 243, 255, 1)" }}
                        className="flex items-center gap-2 cursor-default transition-colors"
                    >
                        <Cpu size={20} /> <span className="text-xs font-mono uppercase tracking-widest">AI Engineering</span>
                    </motion.div>
                    <div className="h-4 w-[1px] bg-steel/20" />
                    <motion.div
                        whileHover={{ scale: 1.1, color: "rgba(0, 243, 255, 1)" }}
                        className="flex items-center gap-2 cursor-default transition-colors"
                    >
                        <Database size={20} /> <span className="text-xs font-mono uppercase tracking-widest">System Architecture</span>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                style={{ opacity }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-steel/30 flex flex-col items-center gap-2 pointer-events-none"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-neon-blue/50 to-transparent" />
                <CodeText className="text-[10px] tracking-[0.2em] uppercase opacity-70">Scroll to Explore</CodeText>
            </motion.div>
        </section>
    );
}
