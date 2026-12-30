"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Muted gameplay loop. Nothing loads until the clip is close to the screen, and
 * it only plays while it is on screen. People who prefer reduced motion get the
 * poster and a play button.
 */
export function GameFootage({
  title,
  video,
  poster,
  width,
  height,
  className,
}: {
  title: string;
  video: string;
  poster: string;
  width: number;
  height: number;
  className?: string;
}) {
  const element = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByHand = useRef(false);

  const load = useCallback(() => {
    const clip = element.current;
    if (!clip || clip.hasAttribute("src")) return;
    clip.poster = poster;
    clip.src = video;
  }, [poster, video]);

  // Setting the source cancels a play that is already under way, and either
  // observer can fire first, so playing always loads the clip before it starts.
  const play = useCallback(() => {
    load();
    element.current?.play().catch(() => {});
  }, [load]);

  useEffect(() => {
    const clip = element.current;
    if (!clip) return;
    const loader = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        load();
        loader.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    const player = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) clip.pause();
        else if (
          !pausedByHand.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          play();
        }
      },
      { threshold: 0.25 },
    );
    loader.observe(clip);
    player.observe(clip);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, [load, play]);

  function toggle() {
    const clip = element.current;
    if (!clip) return;
    pausedByHand.current = !clip.paused;
    if (clip.paused) play();
    else clip.pause();
  }

  return (
    <div className={cn("relative overflow-hidden bg-black", className)}>
      <video
        ref={element}
        aria-label={`${title} gameplay, no sound`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
        style={{ aspectRatio: `${width} / ${height}` }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} the ${title} clip`}
        className="group absolute bottom-0 right-0 grid size-11 cursor-pointer place-items-end p-1.5 text-white focus-visible:outline-white focus-visible:-outline-offset-3"
      >
        {/* Small on the picture, with a full-size touch area around it. */}
        <span className="grid size-6 place-items-center rounded-full bg-black/60 group-hover:bg-black">
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </span>
      </button>
    </div>
  );
}
