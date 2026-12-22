import { cacheLife } from "next/cache";
import { profile } from "@/lib/data";

export type ContributionDay = { date: string; level: number; count: number };
export type Contributions = { total: number; weeks: (ContributionDay | null)[][] };

/**
 * The last year of GitHub contributions, read from the public calendar fragment that
 * github.com renders on profile pages (no token needed). Cached for a day; null on any failure.
 */
export async function getContributions(): Promise<Contributions | null> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch(`https://github.com/users/${profile.githubUser}/contributions`, {
      headers: { "User-Agent": "portfolio-site", Accept: "text/html" },
    });
    if (!res.ok) return null;
    const html = await res.text();

    // Contribution count per cell, from the screen-reader tooltips ("3 contributions on May 31st.")
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*)<\/tool-tip>/g)) {
      const n = /^(\d[\d,]*) contributions?/.exec(m[2].trim());
      counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
    }

    // Cells: id "contribution-day-component-{weekday}-{week}", with data-date and data-level
    const weeks: (ContributionDay | null)[][] = [];
    for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
      const tag = m[0];
      const id = /\bid="(contribution-day-component-(\d+)-(\d+))"/.exec(tag);
      const date = /\bdata-date="([^"]+)"/.exec(tag);
      const level = /\bdata-level="(\d)"/.exec(tag);
      if (!id || !date || !level) continue;
      const day = Number(id[2]);
      const week = Number(id[3]);
      weeks[week] ??= Array<ContributionDay | null>(7).fill(null);
      weeks[week][day] = { date: date[1], level: Number(level[1]), count: counts.get(id[1]) ?? 0 };
    }

    const filled = weeks.filter(Boolean);
    if (filled.length < 10) return null;
    const total = filled.flat().reduce((sum, d) => sum + (d?.count ?? 0), 0);
    return { total, weeks: filled };
  } catch {
    return null;
  }
}
