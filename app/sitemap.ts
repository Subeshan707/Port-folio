import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/data";
import { notes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${siteUrl}/notes`, changeFrequency: "weekly", priority: 0.7 },
    ...notes.map((n) => ({ url: `${siteUrl}/notes/${n.slug}`, lastModified: n.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
