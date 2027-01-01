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
  const [turn, setTurn] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [onScreen, setOnScreen] = useState<number[]>([]);
  const active = pointed ?? focused ?? turn;
  const held = pointed !== null || focused !== null;

  // Starts once the page has loaded, so the films never compete with the first paint.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
      if (!still.matches && !saving) setRunning(true);
    };
    const stop = () => still.matches && setRunning(false);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    still.addEventListener("change", stop);
    return () => {
      removeEventListener("load", start);
      still.removeEventListener("change", stop);
    };
  }, []);

  // On a phone the wall is taller than the screen: only the people in view take turns.
  useEffect(() => {
    const cards = [...wall.current!.querySelectorAll("li")];
    const seen = new Set<number>();
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = cards.indexOf(entry.target as HTMLLIElement);
          if (entry.isIntersecting) seen.add(i);
          else seen.delete(i);
        }
        setOnScreen([...seen].sort());
      },
      { threshold: 0.25 },
    );
    cards.forEach((card) => watch.observe(card));
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!running || held || !onScreen.length) return;
    const id = setInterval(
      () => setTurn((now) => onScreen.find((i) => i > now) ?? onScreen[0]!),
      TURN,
    );
    return () => clearInterval(id);
  }, [running, held, onScreen]);

  useEffect(() => {
    wall.current?.querySelectorAll("video").forEach((film, i) => {
      if (!running || i !== active || !onScreen.includes(i)) return film.pause();
      if (!film.src) film.src = slats[i]!.video;
      film.playbackRate = 0.85;
      film.play().catch(() => {});
    });
  }, [active, running, onScreen, slats]);

  return (
    <div ref={wall} className="relative min-h-0">
      <ul
        id={id}
        aria-label={label}
        className="film-wall"
        onPointerLeave={() => setPointed(null)}
        onBlur={() => setFocused(null)}
      >
        {slats.map((slat, i) => {
          return (
            <li
              key={slat.slug}
              className="team-card film-slat"
              data-active={i === active}
              style={slat.style}
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                setPointed(i);
                setTurn(i);
              }}
              onFocus={() => {
                setPointed(null);
                setFocused(i);
                setTurn(i);
              }}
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
