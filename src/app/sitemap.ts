import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { team } from "@/content/team";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: team
        .map((member) => member.updated)
        .sort()
        .at(-1),
      priority: 1,
      images: team.map((member) => `${site.url}${member.portrait.src}`),
    },
    ...team.map((member) => ({
      url: `${site.url}/team/${member.slug}`,
      lastModified: member.updated,
      priority: 0.9,
      images: [`${site.url}${member.portrait.src}`],
    })),
  ];
}
