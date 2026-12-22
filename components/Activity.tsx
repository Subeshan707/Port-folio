import { profile } from "@/lib/data";
import type { GitHubStats } from "@/lib/github";
import type { LeetCodeStats } from "@/lib/leetcode";
import type { Contributions } from "@/lib/contributions";
import { Container, SectionHeading } from "@/components/ui";

// Fixed time zone so the server and browser format dates identically
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// Heatmap shades: empty → full accent
const levelColor = ["#ebe9e4", "#f9cdb6", "#f19a72", "#dc6533", "#c2410c"];

type Props = { github: GitHubStats; leetcode: LeetCodeStats | null; contributions: Contributions | null };

const card = "rounded-xl border border-line bg-white p-5 sm:p-6";
const cardTitle = "text-sm font-semibold text-ink";

export default function Activity({ github, leetcode, contributions }: Props) {
  const maxLang = Math.max(1, ...github.languages.map((l) => l.count));

  const numbers = [
    { value: github.publicRepos, label: "Public repositories" },
    ...(contributions ? [{ value: contributions.total, label: "Contributions, last 12 months" }] : []),
    ...(github.years !== null && github.since ? [{ value: `${github.years}+`, label: `Years on GitHub (since ${github.since})` }] : []),
    ...(leetcode ? [{ value: leetcode.total, label: "LeetCode problems solved" }] : []),
  ];

  return (
    <section id="activity" className="border-b border-line bg-paper-2/50 py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Activity" title="GitHub and LeetCode" intro="Pulled live from both sites and refreshed daily." />

        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <li key={n.label} data-reveal style={{ "--delay": i } as React.CSSProperties} className="rounded-xl border border-line bg-white px-5 py-4">
              <p className="text-3xl font-semibold tracking-tight text-ink">{n.value}</p>
              <p className="mt-1 text-sm text-muted">{n.label}</p>
            </li>
          ))}
        </ul>

        {/* Contribution calendar */}
        {contributions && (
          <div data-reveal className={`${card} mt-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className={cardTitle}>Contribution calendar</h3>
              <span className="flex items-center gap-1.5 text-xs text-muted" aria-hidden>
                Less
                {levelColor.map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />
                ))}
                More
              </span>
            </div>
            {/* Scrolls sideways on phones, with the newest weeks in view */}
            <div className="mt-4 overflow-x-auto pb-1 [direction:rtl] md:overflow-visible md:[direction:ltr]">
              <div className="inline-flex gap-[3px] [direction:ltr] md:flex md:w-full" role="img" aria-label={`${contributions.total} GitHub contributions in the last 12 months`}>
                {contributions.weeks.map((week, w) => {
                  const first = week.find(Boolean);
                  const showMonth = first && (w === 0 || first.date.slice(8) <= "07");
                  return (
                    <div key={w} className="relative flex flex-col gap-[3px] pt-5 md:flex-1">
                      <span className="absolute left-0 top-0 whitespace-nowrap text-[10px] leading-none text-muted">
                        {showMonth ? monthFmt.format(new Date(first.date)) : ""}
                      </span>
                      {week.map((d, i) =>
                        d ? (
                          <span
                            key={i}
                            title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${dayFmt.format(new Date(d.date))}`}
                            className="h-[11px] w-[11px] rounded-[2px] md:aspect-square md:h-auto md:w-full"
                            style={{ background: levelColor[d.level] ?? levelColor[0] }}
                          />
                        ) : (
                          <span key={i} className="h-[11px] w-[11px] md:aspect-square md:h-auto md:w-full" />
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {github.languages.length > 0 && (
            <div data-reveal className={card}>
              <h3 className={cardTitle}>Languages by repository</h3>
              <ul className="mt-4 space-y-3">
                {github.languages.map((l) => (
                  <li key={l.name}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-ink">{l.name}</span>
                      <span className="text-muted">{l.count}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-paper-2">
                      <div className="h-full rounded-full bg-signal" style={{ width: `${(l.count / maxLang) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {leetcode && (
            <div data-reveal style={{ "--delay": 1 } as React.CSSProperties} className={card}>
              <h3 className={cardTitle}>LeetCode solved</h3>
              <ul className="mt-4 space-y-3">
                {[
                  { k: "Easy", v: leetcode.easy, c: "#059669" },
                  { k: "Medium", v: leetcode.medium, c: "#d97706" },
                  { k: "Hard", v: leetcode.hard, c: "#dc2626" },
                ].map((d) => (
                  <li key={d.k}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-ink">{d.k}</span>
                      <span className="text-muted">{d.v}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-paper-2">
                      <div className="h-full rounded-full" style={{ width: `${(d.v / Math.max(1, leetcode.total)) * 100}%`, background: d.c }} />
                    </div>
                  </li>
                ))}
              </ul>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-medium text-signal hover:underline">
                LeetCode profile ↗
              </a>
            </div>
          )}

          {github.recent.length > 0 && (
            <div data-reveal style={{ "--delay": 2 } as React.CSSProperties} className={card}>
              <h3 className={cardTitle}>Recently updated repositories</h3>
              <ul className="mt-2 divide-y divide-line">
                {github.recent.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-3">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-ink group-hover:text-signal">{r.name.replace(/[-_]/g, " ")}</span>
                        <span className="text-xs text-muted">
                          {r.language ?? "—"} · {dateFmt.format(new Date(r.pushedAt))}
                        </span>
                      </span>
                      <span className="shrink-0 text-muted" aria-hidden>
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
