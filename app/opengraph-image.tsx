import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { ogCard } from "@/lib/og";

export const alt = `${profile.name}: ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return ogCard({
    eyebrow: "Portfolio",
    title: profile.name,
    body: `${profile.role} · ${profile.location}`,
    chips: ["Web", "AI", "Quantum ML"],
    footer: siteUrl.replace(/^https?:\/\//, ""),
  });
}
