import type { Metadata } from "next";

import { ShapeLink } from "@/components/ui/shape-link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.notFound.pageTitle,
};

/** 404 (brief §8.3): one huge number on black. */
export default function NotFound() {
  const copy = site.notFound;

  return (
    <section className="relative isolate -mt-(--nav-height) flex min-h-svh items-center overflow-hidden bg-night-950">
      <div className="container-site flex flex-col items-start gap-8 py-24">
        <p className="type-display text-[clamp(12rem,44vw,40rem)] leading-[0.78] text-[#e8452a]">
          {copy.eyebrow}
        </p>
        <h1 className="type-display text-display leading-[0.86] text-star uppercase">
          {copy.title}
        </h1>
        <ShapeLink href={copy.cta.href}>{copy.cta.label}</ShapeLink>
      </div>
    </section>
  );
}
