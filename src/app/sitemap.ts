import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { team } from "@/content/team";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: site.url,
      lastModified,
      priority: 1,
      images: team.map((member) => `${site.url}${member.portrait.src}`),
    },
    ...team.map((member) => ({
      url: `${site.url}/team/${member.slug}`,
      lastModified,
      priority: 0.9,
      images: [`${site.url}${member.portrait.src}`],
    })),
  ];
}
