import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/site/section-heading";
import { TrackedLink } from "@/components/site/tracked-link";
import type { LatestVideo } from "@/lib/content/types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/** The latest channel uploads. */
export function WatchTheBuild({ videos }: { videos: LatestVideo[] }) {
  if (videos.length === 0) return null;

  return (
    <section className="page-gutter border-t border-border py-17 desk:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading>Watch the build</SectionHeading>
        <Link href="/youtube" className="font-bold underline underline-offset-4">
          All episodes
        </Link>
      </div>
      <div className="mt-10 grid gap-6 desk:grid-cols-3">
        {videos.map((video) => (
          <TrackedLink
            key={video.videoId}
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            event="video_click"
            eventProps={{ videoId: video.videoId, location: "game_watch_build" }}
            className="group block"
          >
            <div className="relative aspect-video overflow-hidden rounded-(--card-radius)">
              <Image
                src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(min-width: 821px) 33vw, 100vw"
                unoptimized
                className="object-cover transition-transform duration-350 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-3.5 line-clamp-2 text-lg font-bold leading-[1.3]">{video.title}</h3>
            <p className="text-[15px] text-muted-foreground">
              {dateFormat.format(new Date(video.published))}
            </p>
          </TrackedLink>
        ))}
      </div>
    </section>
  );
}
