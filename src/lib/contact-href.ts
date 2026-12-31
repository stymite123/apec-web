/** On a member's page "Contact" goes to that person's own contact section, not the studio's. */
export const contactHref = (path: string, studio: string, profiles: string[]) =>
  profiles.includes(path) ? `${path}#contact` : studio;
