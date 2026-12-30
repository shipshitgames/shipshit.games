/**
 * Typed schema for the committed content snapshot in `apps/web/content/`.
 *
 * `scripts/sync-content.ts` regenerates these files from GitHub and YouTube; the
 * website only reads the committed copies, so builds need no network access.
 */

export type ActivityEvent =
  | {
      type: "pr_merged";
      repo: string;
      number: number;
      title: string;
      url: string;
      date: string;
    }
  | {
      type: "commit";
      repo: string;
      sha: string;
      message: string;
      url: string;
      date: string;
    };

export interface ActivityStats {
  mergedPrsTotal: number;
  commitsLast30d: number;
}

export interface ActivitySnapshot {
  generatedAt: string;
  events: ActivityEvent[];
  stats: ActivityStats;
}

export interface FeaturedVideo {
  videoId: string;
  title: string;
  published: string;
  summary: string;
}

export interface SiteMeta {
  /** Resolved UC… channel id for @ShipShitShow; null when resolution failed. */
  youtubeChannelId: string | null;
  youtubeFeatured: FeaturedVideo[];
}

export interface LatestVideo {
  videoId: string;
  title: string;
  published: string;
}
