"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition, type CSSProperties } from "react";

const KEY = "apec:portrait-motion";

/**
 * The full-height moving portrait. The still frame paints first; the video is fetched
 * once the page has loaded, and never on its own with reduced motion or data saving.
 * The visitor's pause choice is remembered.
 */
export function FilmPortrait({
  name,
  video,
  poster,
  face,
  focusWide,
  alt,
  labels,
}: {
  /** Shared with this person's card elsewhere, so the one becomes the other. */
  name: string;
  video: string;
  poster: string;
  face: number;
  focusWide: number;
  alt: string;
  labels: { play: string; pause: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const el = ref.current;
    if (!el) return;
    if (!el.src) el.src = video;
    el.playbackRate = 0.85;
    el.play().catch(() => {});
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    let chosen: string | null = null;
    try {
      chosen = localStorage.getItem(KEY);
    } catch {}
    const wanted = () => (chosen ? chosen === "playing" : !still);
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return el.pause();
      try {
        chosen = localStorage.getItem(KEY);
      } catch {}
      if (wanted()) play();
    });
    const start = () => seen.observe(el);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      removeEventListener("load", start);
      seen.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    try {
      localStorage.setItem(KEY, playing ? "paused" : "playing");
    } catch {}
    if (playing) ref.current?.pause();
    else play();
  };

  const place = { "--face": face, "--focus-wide": `${focusWide}%` } as CSSProperties;
  return (
    <>
      <ViewTransition name={name} share="person" default="none">
        <div
          className="film-portrait absolute inset-x-0 top-0 h-[64svh] wide:inset-y-0 wide:right-0 wide:left-auto wide:h-full wide:w-[82%]"
          style={place}
        >
          <Image
            src={poster}
            alt={alt}
            fill
            fetchPriority="high"
            preload
            quality={85}
            sizes="(min-width: 768px) 82vw, 180vw"
            className="film-crop object-cover"
          />
          <video
            ref={ref}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="film-crop absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 data-[on=true]:opacity-100"
            data-on={playing}
          />
        </div>
      </ViewTransition>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        className="absolute top-[calc(64svh-4rem)] right-4 z-20 grid size-11 place-items-center rounded-full border border-white/20 bg-studio-950/50 text-white transition-colors duration-200 hover:bg-studio-950/80 wide:top-auto wide:right-12 wide:bottom-36"
      >
        {playing ? (
          <PauseIcon aria-hidden className="size-4" />
        ) : (
          <PlayIcon aria-hidden className="size-4" />
        )}
      </button>
    </>
  );
}
