import { cacheLife } from "next/cache";
import { profile, stats } from "@/lib/data";

const FALLBACK = stats.find((s) => s.id === "repos")?.value ?? 0;

/**
 * Public repository count from the GitHub API, cached for a day.
 * Set GITHUB_TOKEN to lift the unauthenticated rate limit (60 requests/hour per IP);
 * on any failure the hard-coded fallback in lib/data.ts is used, so the build never breaks.
 */
export async function getRepoCount(): Promise<number> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch(`https://api.github.com/users/${profile.githubUser}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-site",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) return FALLBACK;
    const data: { public_repos?: unknown } = await res.json();
    return typeof data.public_repos === "number" ? data.public_repos : FALLBACK;
  } catch {
    return FALLBACK;
  }
}
