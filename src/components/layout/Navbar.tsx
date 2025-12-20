"use client";
import React, { useState, useEffect } from "react";
import { CodeText } from "@/components/ui/Typography";
import { Github, Linkedin, FileText, Menu, X } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Mission Logs", href: "#projects" },
        { name: "Architecture", href: "#skills" },
        { name: "Journey", href: "#resume-section" },
        { name: "Lab", href: "#github-section" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-obsidian/80 backdrop-blur-md border-white/5 py-4"
                    : "bg-transparent border-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 group">
                    <div className="h-8 w-8 bg-neon-blue/10 border border-neon-blue/30 rounded flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                        <span className="font-code text-neon-blue font-bold">SC</span>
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
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-obsidian/95 border-b border-white/10 p-6 backdrop-blur-xl">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="font-code text-lg text-steel hover:text-neon-blue py-2 border-b border-white/5"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="font-code text-lg text-neon-blue py-2"
                        >
                            Contact
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
