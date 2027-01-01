import { Archivo, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

/**
 * Cinema (DECISIONS 2027-01-01):
 * - The poster cut of Archivo for titles, names and headings.
 * - Archivo for everything read or operated: nav, buttons, body, captions.
 * - JetBrains Mono only inside demonstrations that show real code or logs.
 */
export const poster = localFont({
  variable: "--font-archivo-poster",
  // Archivo pinned to its narrowest width and weight 700, latin only: 14 KB, and the only cut used.
  src: "./fonts/archivo-poster.woff2",
  weight: "700",
  adjustFontFallback: false,
  display: "swap",
});

/**
 * One variable file (weights only): no width axis and no italic (none is used). Each
 * width/weight combination is an instance the browser builds on the first visit; Climb's
 * width axis cost ~200 ms of layout there. Four static weight files measured worse (they
 * arrive at different moments, each forcing another relayout). Measured 2026-10-15.
 */
export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

/** Only for content that is code-like (the automation demo in "What we do"). */
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
