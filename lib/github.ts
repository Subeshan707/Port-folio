import { cacheLife } from "next/cache";
import { profile, stats } from "@/lib/data";

const FALLBACK_REPOS = stats.find((s) => s.id === "repos")?.value ?? 0;

export type GitHubStats = {
  publicRepos: number;
  since: number | null;
  /** Whole years since the account was created (computed inside the cache, refreshed daily) */
  years: number | null;
  languages: { name: string; count: number }[];
  recent: { name: string; url: string; description: string | null; language: string | null; pushedAt: string }[];
};

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};

function headers(): HeadersInit {
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };
}

/**
 * Profile stats and recent activity from the GitHub REST API, cached for a day.
 * Set GITHUB_TOKEN to lift the unauthenticated rate limit (60 requests/hour per IP).
 * Any failure returns safe fallbacks, so the build never breaks.
 */
export async function getGitHubStats(): Promise<GitHubStats> {
  "use cache";
  cacheLife("days");

  const fallback: GitHubStats = { publicRepos: FALLBACK_REPOS, since: null, years: null, languages: [], recent: [] };
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUser}`, { headers: headers() }),
      fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, { headers: headers() }),
    ]);
    if (!userRes.ok || !reposRes.ok) return fallback;

    const user: { public_repos?: number; created_at?: string } = await userRes.json();
    const repos: ApiRepo[] = await reposRes.json();
    // Skip forks and the profile-README repo (named after the user)
    const own = repos.filter((r) => !r.fork && r.name.toLowerCase() !== profile.githubUser.toLowerCase());

    const counts = new Map<string, number>();
    for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    const languages = [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const recent = own.slice(0, 5).map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      pushedAt: r.pushed_at,
    }));

    return {
      publicRepos: typeof user.public_repos === "number" ? user.public_repos : FALLBACK_REPOS,
      since: user.created_at ? new Date(user.created_at).getFullYear() : null,
      years: user.created_at ? Math.floor((Date.now() - new Date(user.created_at).getTime()) / 31_557_600_000) : null,
      languages,
      recent,
    };
  } catch {
    return fallback;
  }
}
