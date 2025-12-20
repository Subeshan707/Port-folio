
"use client";
import React from "react";
import { H2, Paragraph, SectionHeading, CodeText } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RESUME_DATA } from "@/data/resume";
import { Trophy, Mail } from "lucide-react";

export function Achievements() {
    return (
        <section className="py-20 bg-charcoal/20">
            <div className="container mx-auto px-6">
                <SectionHeading number="4">Proof of Work</SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {RESUME_DATA.achievements.map((ach, idx) => (
                        <Card key={idx} className="flex items-start gap-4">
                            <div className="p-3 bg-yellow-500/10 rounded-lg text-yellow-500 border border-yellow-500/20">
                                <Trophy size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg mb-1">{ach.title}</h3>
                                <Paragraph className="text-sm">{ach.result}</Paragraph>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Contact() {
    return (
        <section className="py-32 container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
                <CodeText className="text-neon-blue mb-4 block">System.exit(0)</CodeText>
                <H2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Engineer Real Solutions?</H2>
                <Paragraph className="mb-8">
                    I am currently looking for internship opportunities in Software Engineering and Machine Learning.
                    Let's build something scalable together.
                </Paragraph>
                <div className="flex justify-center gap-4">
                    <a href={`mailto:${RESUME_DATA.profile.email}`}>
                        <Button className="gap-2">
                            <Mail size={18} /> Send Message
                        </Button>
                    </a>
                    <a href={`https://${RESUME_DATA.profile.linkedin}`} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline">Connect on LinkedIn</Button>
                    </a>
                </div>
            </div>
        </section>
    );
}
