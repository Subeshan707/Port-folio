
"use client";
import React, { useEffect, useState } from "react";
import { CodeText, H1, H2, Paragraph } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Terminal } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden pt-20">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto max-w-5xl z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
                        </span>
                        <CodeText className="text-xs tracking-wider">SYSTEM ONLINE</CodeText>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <H1 className="mb-2">
                        Hello, I'm <span className="text-neon-blue">{RESUME_DATA.profile.name.split(' ')[0]}</span>.
                    </H1>
                    <H2 className="text-steel mb-8 max-w-2xl text-2xl md:text-4xl">
                        I build <span className="text-white/90">intelligent systems</span> avoiding <span className="text-white/90">hype</span>.
                    </H2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mb-12"
                >
                    <Paragraph>
                        Engineering scalable AI solutions, computer vision pipelines, and full-stack applications.
                        Pre-final year student transforming complex problems into production-grade software.
                    </Paragraph>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                        View Case Studies <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                        Initiate Contact
                    </Button>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-steel/50 flex flex-col items-center gap-2 animate-bounce"
            >
                <CodeText className="text-xs">SCROLL TO EXPLORE</CodeText>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    );
}
