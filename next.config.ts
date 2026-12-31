import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF is smaller but much slower to decode, which showed as scroll jank.
    formats: ["image/webp"],
    // 85 for the team portraits (large, black-and-white, detail matters).
    qualities: [75, 85],
  },
  /** Short links for bios and business cards: apecdigital.tech/mustafa. */
  async redirects() {
    const short = Object.entries({
      mustafa: "mustafa-ishaq",
      huzaifa: "muhammad-huzaifa",
      hamad: "hamad-alam",
      faizyab: "mian-faizyab",
      abdurrahman: "abdur-rahman",
    }).map(([from, to]) => ({ source: `/${from}`, destination: `/team/${to}`, permanent: true }));
    // The home page's address before the rebuild.
    return [...short, { source: "/home.html", destination: "/", permanent: true }];
  },
  /**
   * Everything under /a/ is content-addressed (the filename is a hash of the bytes),
   * so a repeat visitor never refetches it. The CVs under /cv/ are named for the
   * person instead — the served filename is what a download is saved as, and Vercel's
   * Content-Disposition beats the <a download> attribute — so they are cached for a
   * day rather than forever.
   */
  async headers() {
    return [
      {
        source: "/a/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/cv/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
