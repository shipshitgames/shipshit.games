import { execFileSync } from "node:child_process";

import type {
  ActivityEvent,
  ActivitySnapshot,
} from "../../lib/content/types";

const REPOS = ["shipshitgames/shipshit.games", "shipshitgames/deadrot.com"] as const;

function gh(args: string[]): string {
  return execFileSync("gh", args, { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
}

/** Snapshot merged PRs + recent commits for both repos. */
export function snapshotActivity(
  now: string,
  stats: { gameCount: number; spriteCount: number },
): ActivitySnapshot {
  const events: ActivityEvent[] = [];
  let mergedPrsTotal = 0;
  let commitsLast30d = 0;
  const cutoff = new Date(new Date(now).getTime() - 30 * 24 * 3600 * 1000).toISOString();

  for (const repo of REPOS) {
    const search = JSON.parse(
      gh([
        "api",
        "-X",
        "GET",
        "search/issues",
        "-f",
        `q=repo:${repo} is:pr is:merged`,
        "-f",
        "sort=updated",
        "-f",
        "order=desc",
        "-F",
        "per_page=25",
        "--jq",
        '{total: .total_count, items: [.items[] | {number, title, url: .html_url, mergedAt: .pull_request.merged_at}]}',
      ]),
    ) as { total: number; items: { number: number; title: string; url: string; mergedAt: string | null }[] };
    mergedPrsTotal += search.total;
    for (const pr of search.items) {
      if (!pr.mergedAt) continue;
      events.push({ type: "pr_merged", repo, number: pr.number, title: pr.title, url: pr.url, date: pr.mergedAt });
    }

    const commits = JSON.parse(
      gh([
        "api",
        "-X",
        "GET",
        `repos/${repo}/commits`,
        "-F",
        "per_page=100",
        "--jq",
        '[.[] | {sha: .sha[0:7], message: (.commit.message | split("\n")[0]), url: .html_url, date: .commit.committer.date}]',
      ]),
    ) as { sha: string; message: string; url: string; date: string }[];
    commitsLast30d += commits.filter((c) => c.date >= cutoff).length;
    // Merge commits duplicate the PR events; keep direct commits only.
    for (const commit of commits.slice(0, 20)) {
      if (/^Merge pull request/.test(commit.message)) continue;
      events.push({ type: "commit", repo, ...commit });
    }
  }

  events.sort((a, b) => b.date.localeCompare(a.date));
  return {
    generatedAt: now,
    events: events.slice(0, 80),
    stats: { ...stats, mergedPrsTotal, commitsLast30d },
  };
}
