import { getProject, profile } from "@/lib/data";
import { ogCard } from "@/lib/og";

export const alt = "Project case study cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview image for each case study
export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return ogCard({
    eyebrow: p ? `Case study · ${p.year} · ${p.categories.join(" / ")}` : "Case study",
    title: p?.title ?? "Project",
    body: p?.blurb,
    chips: p?.tags,
    footer: profile.name,
    accent: p?.accent,
  });
}
