"use client";

import { useEffect, useRef } from "react";

import { whenIdle } from "@/lib/idle";

import { lerp, ramp, smooth } from "./math";
import type * as SceneModule from "./scene";

/** When each manifesto line is on screen, in journey progress. The last one stays. */
const LINES = [
  [0.54, 0.69],
  [0.7, 0.84],
  [0.85, 2],
] as const;

/** Where the five discipline chips float (share of the screen) and their tilt. */
const CHIPS = [
  [-0.3, -0.24, -7],
  [0.29, -0.26, 6],
  [-0.26, 0.24, 5],
  [0.31, 0.2, -6],
  [0.03, 0.32, 4],
] as const;
const CHIPS_PHONE = [
  [-0.22, -0.27],
  [0.2, -0.21],
  [-0.2, 0.17],
  [0.22, 0.23],
  [-0.02, 0.31],
] as const;

/**
 * Drives the opening from the scroll position. It only draws while the opening is on
 * screen. Styles live in globals.css (`.intro`); everything here is transform/opacity.
 */
export function IntroMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>("[data-intro]");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const one = (name: string) => root.querySelector<HTMLElement>(`[data-intro-${name}]`)!;
    const copy = one("copy");
    const manifesto = one("manifesto");
    const poster = one("poster");
    const lines = [...root.querySelectorAll<HTMLElement>("[data-intro-line]")].map((el) => ({
      el,
      letters: [...el.querySelectorAll<HTMLElement>("[data-letter]")],
    }));
    const chips = [...root.querySelectorAll<HTMLElement>("[data-intro-chip]")];

    let mark: ReturnType<typeof SceneModule.createMark> | null = null;
    let satin: ReturnType<typeof SceneModule.createSatin> | null = null;
    let frame = 0;
    let last = performance.now();
    let clock = 0;
    let visible = true;
    let stopped = false;
    let top = 0;
    let travel = 1;
    let target = 0;
    let at = -1;

    const layout = (t: number) => {
      const away = smooth(ramp(t, 0.045, 0.15));
      copy.style.opacity = String(1 - away);
      copy.style.visibility = away < 0.999 ? "visible" : "hidden";
      copy.style.transform = `translateY(${-35 * away}px)`;
      const dawn = smooth(ramp(t, 0.485, 0.54));
      if (!mark) poster.style.opacity = String(1 - dawn);

      manifesto.style.opacity = String(dawn);
      manifesto.style.visibility = dawn > 0.001 ? "visible" : "hidden";
      if (dawn <= 0.001) return;
      lines.forEach(({ el, letters }, i) => {
        const [from, to] = LINES[i]!;
        const on = t >= from && t <= to;
        el.style.visibility = on ? "visible" : "hidden";
        if (!on) return;
        const enter = ramp(t, from, from + 0.045);
        const leave = ramp(t, to - 0.03, to);
        letters.forEach((letter, n) => {
          const wait = (n / Math.max(1, letters.length - 1)) * 0.25;
          const rise = smooth(ramp(1.25 * enter - wait, 0, 1));
          const gone = smooth(ramp(1.25 * leave - wait, 0, 1));
          letter.style.opacity = String(rise * (1 - gone));
          letter.style.transform = `translateY(${70 * (1 - rise) - 65 * gone}px)`;
        });
      });

      // The chips float in, then line up under the last statement.
      const { innerWidth: w, innerHeight: h } = window;
      const phone = w < 760;
      // Five chips in one line need about 1,200 px.
      const stacked = w < 1200;
      const line = smooth(ramp(t, 0.74, 0.86));
      const show = ramp(t, 0.535, 0.57);
      chips.forEach((chip, i) => {
        const [x, y] = phone ? CHIPS_PHONE[i]! : CHIPS[i]!;
        const tilt = phone ? 0 : CHIPS[i]![2];
        const row = stacked
          ? {
              x: i === 4 ? 0 : ((i % 2) - 0.5) * w * 0.44,
              y: h * (0.12 + 0.075 * Math.floor(i / 2)),
            }
          : { x: (i - 2) * Math.min(0.165 * w, 215), y: 0.2 * h };
        const px = lerp((x - 0.025 * ramp(t, 0.55, 0.69)) * w, row.x, line);
        const py = lerp(y * h, row.y, line);
        chip.style.transform = `translate(-50%, -50%) translate(${px}px, ${py}px) rotate(${tilt * (1 - line)}deg)`;
        chip.style.opacity = String(show);
      });
    };

    const draw = (now: number) => {
      frame = 0;
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += step;
      const next = at < 0 ? target : lerp(at, target, 1 - Math.exp(-10 * step));
      const settled = Math.abs(next - target) < 1e-4;
      if (settled ? at !== target : true) layout(settled ? target : next);
      at = settled ? target : next;
      if (at < 0.56) mark?.update(at, clock);
      if (at < 0.5) satin?.update(clock);
      // Past the flood nothing moves by itself: wait for the next scroll.
      if (!settled || at < 0.55) wake();
    };
    const wake = () => {
      if (!frame && visible && !stopped && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const read = () => {
      target = Math.max(0, Math.min(1, (scrollY - top) / travel));
      wake();
    };
    const measure = () => {
      top = root.getBoundingClientRect().top + scrollY;
      travel = Math.max(1, root.offsetHeight - innerHeight);
      mark?.resize();
      satin?.resize();
      at = -1;
      read();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "touch") satin?.point(event.clientX, event.clientY);
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      last = performance.now();
      wake();
    });
    seen.observe(root);
    measure();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", measure);
    addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", wake);

    // No 3D (WebGL off, or the chunk failed): one still screen, and what is below stays put.
    const rest = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      mark?.dispose();
      mark = null;
      const y = scrollY;
      const before = root.offsetHeight;
      root.dataset.still = "";
      copy.style.cssText = "";
      poster.style.opacity = "";
      scrollTo({ top: Math.max(0, y - before + root.offsetHeight), behavior: "instant" });
    };

    // three.js (the costly chunk) is fetched once the page has settled, or at the first touch,
    // scroll or key press, whichever comes first; the still logo holds the place until then.
    let loading = false;
    const load = () => {
      if (stopped || loading) return;
      loading = true;
      import("./scene")
        .then(({ createMark, createSatin }) => {
          if (stopped) return;
          mark = createMark(one("scene"));
          satin = createSatin(one("satin"));
          mark.update(Math.max(0, at), 0);
          root.dataset.ready = "";
          poster.style.opacity = "";
          at = -1;
          wake();
        })
        .catch((error: unknown) => {
          console.warn("3D opening unavailable, showing the logo", error);
          if (!stopped) rest();
        });
    };
    const early = ["scroll", "touchstart", "pointerdown", "keydown"] as const;
    let timer = 0;
    let cancelIdle = () => {};
    const settle = () => {
      timer = window.setTimeout(() => (cancelIdle = whenIdle(load)), 3500);
    };
    const go = () => {
      early.forEach((name) => removeEventListener(name, go));
      clearTimeout(timer);
      cancelIdle();
      load();
    };
    early.forEach((name) => addEventListener(name, go, { passive: true, once: true }));
    if (document.readyState === "complete") settle();
    else addEventListener("load", settle, { once: true });

    return () => {
      stopped = true;
      early.forEach((name) => removeEventListener(name, go));
      removeEventListener("load", settle);
      clearTimeout(timer);
      cancelIdle();
      cancelAnimationFrame(frame);
      seen.disconnect();
      removeEventListener("scroll", read);
      removeEventListener("resize", measure);
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", wake);
      mark?.dispose();
      satin?.dispose();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
