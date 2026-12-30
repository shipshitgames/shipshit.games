"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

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
}: {
  title: string;
  video: string;
  poster: string;
  width: number;
  height: number;
}) {
  const element = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByHand = useRef(false);

  useEffect(() => {
    const clip = element.current;
    if (!clip) return;
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        clip.poster = poster;
        clip.src = video;
        loader.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    const player = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) clip.pause();
        else if (
          !pausedByHand.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          clip.play().catch(() => {});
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
  }, [poster, video]);

  function toggle() {
    const clip = element.current;
    if (!clip) return;
    pausedByHand.current = !clip.paused;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  }

  return (
    <div className="relative overflow-hidden rounded-(--card-radius) border-6 border-(--page) bg-black">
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
        aria-label={playing ? "Pause the clip" : "Play the clip"}
        className="absolute bottom-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-white"
      >
        {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
    </div>
  );
}
