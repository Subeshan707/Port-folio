"use client";
import React, { useState, useEffect } from "react";
import { CodeText } from "@/components/ui/Typography";
import { Github, Linkedin, FileText, Menu, X } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        }
    }, [mobileMenuOpen]);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Mission Logs", href: "#projects" },
        { name: "Architecture", href: "#skills" },
        { name: "Credentials", href: "#certifications" },
        { name: "Resume", href: "#resume-section" },
        { name: "Lab", href: "#github-section" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b",
                scrolled || mobileMenuOpen
                    ? "bg-obsidian/80 backdrop-blur-md border-white/5 py-3 sm:py-4 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
                    : "bg-transparent border-transparent py-4 sm:py-6"
            )}
        >
            <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 group z-50 relative">
                    <div className="h-8 w-8 bg-neon-blue/10 border border-neon-blue/30 rounded flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                        <span className="font-code text-neon-blue font-bold text-xs">SC</span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="font-code text-xs text-steel hover:text-neon-blue transition-colors uppercase tracking-wider"
                        >
                            <span className="text-neon-blue/50 mr-1">//</span>
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="font-code text-xs px-4 py-2 bg-neon-blue/10 text-neon-blue border border-neon-blue/20 rounded hover:bg-neon-blue hover:text-obsidian transition-colors uppercase tracking-wider"
                    >
                        Execute Connection
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white z-50 relative p-2"
                    aria-label="Toggle menu"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 bg-obsidian pt-24 px-6 md:hidden flex flex-col h-[100dvh] overflow-y-auto"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, idx) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="font-code text-xl text-steel hover:text-neon-blue py-4 border-b border-white/5 flex items-center justify-between"
                                >
                                    <span>
                                        <span className="text-neon-blue/30 mr-2 text-sm">0{idx + 1}</span>
                                        {link.name}
                                    </span>
                                </motion.a>
                            ))}
                            <motion.a
                                href="#contact"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                onClick={() => setMobileMenuOpen(false)}
                                className="font-code text-center mt-8 py-4 bg-neon-blue/10 text-neon-blue border border-neon-blue/20 rounded-lg hover:bg-neon-blue hover:text-obsidian transition-colors uppercase tracking-wider font-bold"
                            >
                                Execute Connection
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
