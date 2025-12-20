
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
        { name: "Projects", href: "#projects" },
        { name: "Skills", href: "#skills" },
        { name: "Contact", href: "#contact" },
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
                        <span className="font-code text-neon-blue font-bold">S</span>
                    </div>
                    <CodeText className="text-white hidden sm:block">sys.admin</CodeText>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="font-code text-sm text-steel hover:text-neon-blue transition-colors"
                        >
                            <span className="text-neon-blue/50 mr-1">//</span>
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <a href={`https://${RESUME_DATA.profile.github}`} target="_blank" rel="noopener noreferrer" className="text-steel hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <a href={`https://${RESUME_DATA.profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-steel hover:text-white transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="/resume.pdf" className="text-steel hover:text-white transition-colors">
                        <FileText size={20} />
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
                                className="font-code text-lg text-steel hover:text-neon-blue"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
