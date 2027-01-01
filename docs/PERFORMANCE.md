# Performance

Budgets (brief §11, mobile Lighthouse): Performance ≥ 90 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO = 100 · LCP < 2.5 s · CLS < 0.1 · INP < 200 ms · initial JS < 250 KB gzip.

## Phase 3 baseline — 2026-10-08

Placeholder home page, production build (`next start`), `lhci autorun` (mobile, simulated throttling), 3 runs on this Windows laptop.

| Run | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| 1 | 0.78 | 1.00 | 1.00 | 0.90 | 2.6 s | 770 ms | 0 |
| 2 | 0.90 | 1.00 | 1.00 | 0.90 | 3.3 s | 110 ms | 0 |
| 3 | 0.65 | 1.00 | 1.00 | 0.90 | 3.1 s | 2,040 ms | 0 |

- **Median performance 0.78** (below 90). Variance is high: one style/layout task ranged 154 ms → 2,080 ms between identical runs. A Chrome trace with real 4× CPU throttling (Playwright) showed no task over ~240 ms (framework script evaluation ≈ 200–240 ms, first layout of 165 elements ≈ 120–140 ms), so the spikes are machine contention under simulated throttling. Re-measure on Vercel previews / PageSpeed Insights before tuning.
- **SEO 0.90:** no meta description yet (draft added in v1 build).
- **Initial JS ≈ 212 KB gzip** (modern browsers; the 38.5 KB `noModule` polyfill chunk is excluded): React DOM ≈ 70 KB, Next runtime ≈ 44 KB, GSAP + ScrollTrigger + CustomEase + Lenis + Radix + icons ≈ 78 KB.
- **LCP element:** the hero `<h1>` (text, as intended).
- Lighthouse can't audit the 404 page (it refuses non-200 documents).

### Levers if performance stays under 90
1. Lazy-load the mobile menu's Radix Sheet on first open (≈ 15–20 KB off the shared chunk).
2. Load GSAP/ScrollTrigger only in components that animate, not in the root provider.
3. Check `render-blocking-resources` (one CSS file, ~200 ms) — inline critical CSS via `experimental.inlineCss` if it stays.

## Rebuilt site, phone Lighthouse — 2026-12-31 / 2027-01-01

Production build, local `next start`, phone preset with simulated throttling, 3 runs each (`E:/apec/lh.sh`).

| Page | Before (31 Dec) | After: performance (3 runs) | FCP | LCP | TBT |
| --- | --- | --- | --- | --- | --- |
| Home | 53 (TBT 1,250 ms, LCP 5.6 s) | 79, 79, 79 | 1.2 s | 5.7 s | 40 ms |
| Member | 83 (LCP 4.7 s) | 82, 82, 82 | 1.2 s | 4.8 s | 20-40 ms |

Accessibility 96, best practices 100, SEO 100, CLS 0 on all pages. The 3D chunk no longer runs before first touch, first scroll or 3.5 s after load. The simulated LCP (the opening still / the portrait still) is still about 5 s: its real, observed paint is about 0.5 s, and the model delays it behind about 315 KB of preloaded Newsreader font files. Not preloading them was measured worse (FCP 2.7 s). A smaller Newsreader file (no optical-size axis) would remove most of that cost but changes the type design.

**After the Codex review (2027-01-01).** Newsreader pinned to its one used cut (279 KB → 45 KB), same phone preset: home 84, 85 and 86 (LCP 4.3-4.6 s), Mustafa, Hamad, Faizyab and Abdur Rahman 89 (LCP 3.7 s), Huzaifa 86 (LCP 4.2 s). The site live on `main` the same night: home 38 (LCP 7.2 s, TBT 3.5 s), one run over the network. Accessibility 96 (the decorative footer wordmark's contrast), best practices 100, SEO 100. Still under the target of 90 / 2.5 s LCP. The member stills are 20-50 KB, so a smaller `sizes` would not move this.

**Cinema look (2027-01-01, 60417d0).** Same phone preset: home 86 (LCP 4.1 s), Hamad 91 (3.4 s), Huzaifa 90
(3.6 s). Accessibility 100 (was 96), best practices 100, SEO 100, CLS 0. The 3D library is gone.
