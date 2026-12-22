import { cacheLife } from "next/cache";

export type LeetCodeStats = { total: number; easy: number; medium: number; hard: number };

const USERNAME = "Subeshan";

/**
 * Solved-problem counts from LeetCode's public GraphQL endpoint, cached for a day.
 * LeetCode has no official API: on any failure this returns null and the UI hides the card.
 */
export async function getLeetCodeStats(): Promise<LeetCodeStats | null> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query: "query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}",
        variables: { u: USERNAME },
      }),
    });
    if (!res.ok) return null;
    const json: {
      data?: { matchedUser?: { submitStatsGlobal?: { acSubmissionNum?: { difficulty: string; count: number }[] } } };
    } = await res.json();
    const rows = json.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    if (!rows) return null;
    const get = (d: string) => rows.find((r) => r.difficulty === d)?.count ?? 0;
    return { total: get("All"), easy: get("Easy"), medium: get("Medium"), hard: get("Hard") };
  } catch {
    return null;
  }
}
