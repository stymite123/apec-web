import { services } from "@/content/services";
import { site } from "@/content/site";
import { team, type Member } from "@/content/team";
import { isTodo } from "@/lib/todo";

/*
 * schema.org data. Every person and the studio have one stable @id, so search engines
 * join the home page, the member pages and the profiles elsewhere into the same entity.
 */
export const memberUrl = (member: Member) => `${site.url}/team/${member.slug}`;
const personId = (member: Member) => `${memberUrl(member)}#person`;
const ORG_ID = `${site.url}/#organization`;
const founder = team.find((member) =>
  member.ventures?.some((v) => v.name === site.name && v.role === "Founder"),
);

export const organization = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: site.name,
  alternateName: [site.shortName, "APEC Digital Pakistan"],
  url: site.url,
  logo: `${site.url}/a/d56ab04558.webp`,
  image: `${site.url}/opengraph-image`,
  description: isTodo(site.description) ? undefined : site.description,
  slogan: isTodo(site.tagline) ? undefined : site.tagline,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  areaServed: "Worldwide",
  sameAs: [site.contact.youtube],
  founder: founder && { "@id": personId(founder) },
  employee: team.map((member) => ({ "@id": personId(member) })),
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      provider: { "@id": ORG_ID },
    },
  })),
});

/** What the home page shows of each person; the rest is on their own page. */
const personCard = (member: Member) => ({
  "@type": "Person",
  "@id": personId(member),
  name: member.name,
  jobTitle: member.role,
  url: memberUrl(member),
  worksFor: { "@id": ORG_ID },
});

export const person = (member: Member) => {
  return {
    ...personCard(member),
    description: member.answer,
    image: {
      "@type": "ImageObject",
      url: `${site.url}${member.portrait.src}`,
      caption: member.name,
    },
    telephone: `+${member.whatsapp}`,
    homeLocation: { "@type": "Place", name: member.location },
    alumniOf: member.education && {
      "@type": "CollegeOrUniversity",
      name: member.education.school,
    },
    knowsAbout: [
      ...new Set([
        ...member.capabilities.map((c) => c.title),
        ...member.skills.flatMap((s) => s.items),
      ]),
    ],
    knowsLanguage: member.languages,
    affiliation: member.ventures
      ?.filter((venture) => venture.name !== site.name)
      .map((venture) => ({
        "@type": "Organization",
        name: venture.name,
        url: venture.href,
        description: venture.summary,
      })),
    sameAs: member.socials.map((social) => social.url),
  };
};

export const homeGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    organization(),
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    ...team.map(personCard),
  ],
});

export const profileGraph = (member: Member) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": memberUrl(member),
      url: memberUrl(member),
      name: member.seo.title,
      description: member.seo.description,
      inLanguage: "en",
      dateModified: member.updated,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": personId(member) },
    },
    person(member),
    { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: site.name, item: site.url },
        { name: site.member.breadcrumbTeam, item: `${site.url}/#team` },
        { name: member.name, item: memberUrl(member) },
      ].map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
    },
  ],
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
