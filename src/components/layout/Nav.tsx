import { TemporaryApexMark } from "@/components/brand/TemporaryApexMark";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavIsland } from "@/components/layout/NavIsland";
import { site } from "@/content/site";
import { team } from "@/content/team";

const profiles = team.map((member) => `/team/${member.slug}`);

export function Nav() {
  return (
    <NavIsland
      brand={site.name}
      mark={<TemporaryApexMark className="w-6 text-star" color="currentColor" />}
      links={site.nav}
      cta={site.cta}
      profiles={profiles}
      menu={
        <MobileMenu
          links={site.nav.filter((link) => link.href !== site.cta.href)}
          cta={site.cta}
          profiles={profiles}
          labels={{ openMenu: site.labels.openMenu, menuTitle: site.labels.menuTitle }}
        />
      }
    />
  );
}
