// Notes (blog). Each entry's body lives in content/notes/<slug>.mdx.
export type Note = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  tags: string[];
  /** Minutes */
  read: number;
  /** Related case study, if any */
  project?: string;
};

export const notes: Note[] = [
  {
    slug: "voice-agent-hospital-booking",
    title: "From a phone call to a booked appointment",
    summary: "How a Vapi voice agent, an n8n workflow and a small Express API turn a spoken request into a stored hospital appointment and a confirmation email.",
    date: "2026-12-22",
    tags: ["Vapi", "n8n", "Node.js", "MySQL"],
    read: 4,
    project: "ai-voice-appointment-booking",
  },
  {
    slug: "hybrid-quantum-lung-cancer",
    title: "A hybrid quantum–classical network for CT scans",
    summary: "Pairing a ResNet-18 feature extractor with PennyLane quantum layers, handling class imbalance, and what a 12–22% gain over baselines actually involved.",
    date: "2026-12-22",
    tags: ["PyTorch", "PennyLane", "Medical AI"],
    read: 4,
    project: "quantum-lung-cancer-detection",
  },
  {
    slug: "hackathon-log",
    title: "Hackathon log: five national events",
    summary: "1st at LEO Summit 2026, 4th at AI Ignite, a Unisys UIP 16 pre-final, top 6 at an AI Agents hackathon and a Xyntra final: the results, and the projects that came out of them.",
    date: "2026-12-22",
    tags: ["Hackathons", "Teamwork"],
    read: 3,
  },
];

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}

export const noteDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
