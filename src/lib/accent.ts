import type { CSSProperties } from "react";

import type { Accent } from "@/content/schema";

/**
 * Each person's own colour, taken from the light of their film: `field` fills their chapter,
 * `ink` is the text on it (4.8:1 or more), `soft` is the same colour as text on black.
 */
export const COLOURS: Record<Accent, { field: string; ink: string; soft: string }> = {
  amber: { field: "#eba937", ink: "#12100d", soft: "#f2bb58" },
  wine: { field: "#6d1433", ink: "#f4efe6", soft: "#f08aa0" },
  red: { field: "#e8452a", ink: "#12100d", soft: "#ff7355" },
  cobalt: { field: "#2140f0", ink: "#f4efe6", soft: "#8fa3ff" },
  green: { field: "#17603f", ink: "#f4efe6", soft: "#63c795" },
};

export const accentVars = (accent: Accent) => {
  const { field, ink, soft } = COLOURS[accent];
  return { "--field": field, "--field-ink": ink, "--who": soft } as CSSProperties;
};
