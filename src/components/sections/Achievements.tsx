
"use client";
import React from "react";
import { Paragraph, SectionHeading } from "@/components/ui/Typography";
import { Card } from "@/components/ui/Card";
import { RESUME_DATA } from "@/data/resume";
import { Trophy } from "lucide-react";

export function Achievements() {
    return (
        <section className="py-20 bg-charcoal/20">
            <div className="container mx-auto px-6">
                <SectionHeading number="4">Proof of Work</SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {RESUME_DATA.achievements.map((ach, idx) => (
                        <Card key={idx} className="flex items-start gap-4 hover:border-neon-blue/40 transition-colors">
                            <div className="p-3 bg-neon-blue/10 rounded-lg text-neon-blue border border-neon-blue/20">
                                <Trophy size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg mb-1">{ach.title}</h3>
                                <Paragraph className="text-sm text-steel/80">{ach.result}</Paragraph>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
