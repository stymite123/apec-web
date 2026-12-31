export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 → 1 while `t` goes from `a` to `b`. */
export const ramp = (t: number, a: number, b: number) =>
  Math.max(0, Math.min(1, (t - a) / (b - a)));
export const smooth = (t: number) => t * t * (3 - 2 * t);
