"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type CSSProperties } from "react";

export type Slat = {
  slug: string;
  name: string;
  role: string;
  video: string;
  poster: string;
  style: CSSProperties;
};

const TURN = 5000;

/**
 * The opening: five living films side by side (stacked on tall screens). One is awake at a
 * time and takes the most room; the turn passes on every five seconds until the visitor
 * points at someone, pauses it, or scrolls away. Each film is the link to that person.
 * With reduced motion or data saving the stills stay and nothing moves by itself.
 */
export function FilmWall({
  id,
  label,
  slats,
  labels,
}: {
  id: string;
  label: string;
  slats: Slat[];
  labels: { play: string; pause: string };
}) {
  const wall = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);

  // Starts once the page has loaded, so the films never compete with the first paint.
  useEffect(() => {
    const quiet =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (quiet) return;
    const start = () => setRunning(true);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    if (wall.current) seen.observe(wall.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!running || held || !visible) return;
    const id = setInterval(() => setActive((now) => (now + 1) % slats.length), TURN);
    return () => clearInterval(id);
  }, [running, held, visible, slats.length]);

  useEffect(() => {
    wall.current?.querySelectorAll("video").forEach((film, i) => {
      if (!running || !visible || i !== active) return film.pause();
      if (!film.src) film.src = slats[i]!.video;
      film.playbackRate = 0.85;
      film.play().catch(() => {});
    });
  }, [active, running, visible, slats]);

  return (
    <div ref={wall} className="relative min-h-0">
      <ul
        id={id}
        aria-label={label}
        className="film-wall"
        onPointerLeave={() => setHeld(false)}
        onBlur={() => setHeld(false)}
      >
        {slats.map((slat, i) => {
          const wake = () => {
            setHeld(true);
            setActive(i);
          };
          return (
            <li
              key={slat.slug}
              className="team-card film-slat"
              data-active={i === active}
              style={slat.style}
              onPointerEnter={(event) => event.pointerType !== "touch" && wake()}
              onFocus={wake}
            >
              <Link href={`/team/${slat.slug}`} className="absolute inset-0 block">
                <ViewTransition name={`person-${slat.slug}`} share="person" default="none">
                  <span className="film-box absolute inset-0 block">
                    <Image
                      src={slat.poster}
                      alt=""
                      fill
                      preload={i === 0}
                      loading={i === 0 ? undefined : "eager"}
                      fetchPriority={i === 0 ? "high" : "low"}
                      sizes="(min-aspect-ratio: 1/1) 60vw, 100vw"
                      className="film-crop object-cover"
                    />
                    <video
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden
                      onPlaying={(event) => (event.currentTarget.dataset.on = "true")}
                      className="film-crop absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 data-[on=true]:opacity-100"
                    />
                  </span>
                </ViewTransition>
                <span className="film-label">
                  <span className="film-name type-display uppercase">{slat.name}</span>{" "}
                  <span className="film-role">{slat.role}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => setRunning((now) => !now)}
        aria-label={running ? labels.pause : labels.play}
        className="absolute top-3 right-3 z-20 grid size-11 place-items-center rounded-[4px] bg-night-950/70 text-star transition-colors duration-200 hover:bg-night-950"
      >
        {running ? (
          <PauseIcon aria-hidden className="size-4" />
        ) : (
          <PlayIcon aria-hidden className="size-4" />
        )}
      </button>
    </div>
  );
}
