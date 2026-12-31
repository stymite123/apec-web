import {
  AppWindowIcon,
  PenToolIcon,
  SearchIcon,
  SmartphoneIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";

import { IntroMotion } from "@/components/intro/IntroMotion";
import { ShapeLink } from "@/components/ui/shape-link";
import { services } from "@/content/services";
import { site } from "@/content/site";

const ICONS: Record<string, LucideIcon> = {
  seo: SearchIcon,
  "ai-agents": WorkflowIcon,
  web: AppWindowIcon,
  "mobile-apps": SmartphoneIcon,
  "brand-design": PenToolIcon,
};

/**
 * The opening: the APEC mark in real-time 3D breaks into beads, its swoosh floods the
 * screen with morning light, and the manifesto is set on it. Pinned for three screens of
 * scrolling. All text is in the served HTML; with reduced motion or without WebGL it is
 * one still screen with the logo.
 */
export function Intro() {
  const { lines, accent } = site.headline;
  const [meet, start] = site.heroCtas;

  return (
    <section data-intro aria-labelledby="hero-title" className="intro relative -mt-(--nav-height)">
      {/* The navigation turns light once the morning has flooded in (position = progress). */}
      <div
        aria-hidden
        data-theme="dawn"
        className="intro-dawn pointer-events-none absolute inset-x-0 bottom-0"
      />
      <div className="intro-stage sticky top-0 h-svh min-h-[600px] overflow-hidden bg-night-950">
        <div aria-hidden data-intro-satin className="intro-satin absolute inset-0" />

        <div
          data-intro-copy
          className="relative z-10 container-site pt-[calc(var(--nav-height)+min(4rem,7svh))]"
        >
          <h1
            id="hero-title"
            className="type-serif text-[clamp(2.9rem,min(6.6vw,10.6svh),7.25rem)] leading-[0.98]"
          >
            {lines.map((line) => {
              const at = line.indexOf(accent);
              return (
                <span key={line} className="block text-star">
                  {at < 0 ? line : line.slice(0, at)}
                  {at >= 0 && <em className="text-[#f0b9c8]">{accent}</em>}{" "}
                </span>
              );
            })}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.6] text-star/80 md:mt-8 md:text-[18px]">
            {site.subheadline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            {start && <ShapeLink href={start.href}>{start.label}</ShapeLink>}
            {meet && (
              <ShapeLink href={meet.href} variant="outline">
                {meet.label}
              </ShapeLink>
            )}
          </div>
        </div>

        {/* Still logo until the 3D one is ready, and for good without WebGL. */}
        <Image
          data-intro-poster
          src="/a/d56ab04558.webp"
          alt=""
          width={1600}
          height={1600}
          fetchPriority="high"
          preload
          sizes="(min-width: 760px) 44vw, 62vw"
          className="intro-poster absolute"
        />

        <div data-intro-manifesto className="intro-manifesto absolute inset-0 overflow-hidden">
          <span aria-hidden className="intro-arc" />
          <span aria-hidden className="intro-arc intro-arc-2" />
          {site.sections.manifesto.lines.map((line) => (
            <p key={line} data-intro-line className="intro-line type-serif text-dawn-950">
              <span className="sr-only">{line}</span>
              <span aria-hidden>
                {line.split(" ").map((word, w) => (
                  <Fragment key={w}>
                    <span className="inline-block whitespace-nowrap">
                      {[...word].map((letter, i) => (
                        <span key={i} data-letter className="inline-block">
                          {letter}
                        </span>
                      ))}
                    </span>{" "}
                  </Fragment>
                ))}
              </span>
            </p>
          ))}
          <ul className="absolute top-1/2 left-1/2">
            {services.map((service) => {
              const Icon = ICONS[service.slug];
              return (
                <li
                  key={service.slug}
                  data-intro-chip
                  className="absolute top-0 left-0 flex items-center gap-2.5 rounded-full border border-dawn-950/10 bg-cloud px-4 py-3 type-ui text-[13px] whitespace-nowrap text-dawn-950 shadow-[0_10px_24px_-10px_rgb(23_37_90/0.35)] md:px-5 md:py-3.5 md:text-[15px]"
                >
                  {Icon && <Icon aria-hidden className="size-4 text-action-600 md:size-4.5" />}
                  {service.short}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-intro-scene aria-hidden className="pointer-events-none absolute inset-0 z-20" />
        <IntroMotion />
      </div>
    </section>
  );
}
