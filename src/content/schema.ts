import { z } from "zod";

import { TODO_PREFIX } from "@/lib/todo";

/**
 * Content schemas (brief §9.1). Every content file is parsed at module load,
 * so invalid data fails `next build`. Import content only from Server Components
 * (pass plain props to client components) so zod stays out of the browser bundle.
 *
 * Unknown content is a string starting with "TODO:". TODO strings skip the
 * length/word-count rules; in production they are not rendered (see lib/todo.ts).
 */

const todo = z.string().startsWith(TODO_PREFIX);

/** A real value that passes `schema`, or a TODO placeholder. */
const orTodo = <T extends z.ZodType>(schema: T) => z.union([todo, schema]);

const nonEmpty = z.string().trim().min(1);

const wordCount = (min: number, max: number) =>
  nonEmpty.refine(
    (value) => {
      const words = value.split(/\s+/).filter(Boolean).length;
      return words >= min && words <= max;
    },
    { message: `must be ${min}–${max} words` },
  );

export const accentSchema = z.enum(["silver", "brand", "ice", "cobalt", "wine"]);
export const socialPlatformSchema = z.enum(["instagram", "github", "linkedin", "website"]);

const experienceSchema = z.object({
  period: nonEmpty,
  title: nonEmpty,
  org: nonEmpty.optional(),
  summary: nonEmpty,
});

const projectSchema = z.object({
  title: nonEmpty,
  /** Tools and context, one line. */
  stack: nonEmpty,
  summary: nonEmpty,
  link: z.object({ label: nonEmpty, href: z.url() }).optional(),
});

/** A company the member founded or co-founded. */
const ventureSchema = z.object({
  name: nonEmpty,
  role: nonEmpty,
  status: nonEmpty.optional(),
  summary: nonEmpty,
  href: z.url(),
});

export const teamMemberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  /** The day this person's text last changed; search engines read it as the page's date. */
  updated: z.iso.date(),
  order: z.literal([1, 2, 3, 4, 5]),
  name: nonEmpty,
  /** Name used in "Work with {name}"; defaults to the first word of `name`. */
  callName: nonEmpty.optional(),
  role: nonEmpty,
  /** One plain sentence that answers "Who is {name}?" on its own (search and AI answers). */
  answer: nonEmpty.max(240),
  headline: nonEmpty.max(90),
  bio: wordCount(50, 120),
  accent: accentSchema,
  portrait: z.object({ src: nonEmpty, alt: nonEmpty }),
  /** The moving portrait and its first frame. `face`: where the face is across the film, 0 to 1
   * (it is centred on phones and tall screens). `focusWide`: the crop's object-position x in
   * percent on wide screens, where it clears the name. */
  film: z.object({
    video: nonEmpty,
    poster: nonEmpty,
    face: z.number().min(0).max(1),
    focusWide: z.number().min(0).max(100),
  }),
  location: nonEmpty,
  /** Digits only, international format: this person's own WhatsApp. */
  whatsapp: z.string().regex(/^\d{8,15}$/),
  phone: nonEmpty,
  languages: z.array(nonEmpty).optional(),
  education: z.object({ degree: nonEmpty, school: nonEmpty, note: nonEmpty.optional() }).optional(),
  capabilities: z
    .array(z.object({ title: nonEmpty, summary: nonEmpty }))
    .min(3)
    .max(5),
  skills: z.array(z.object({ name: nonEmpty, items: z.array(nonEmpty).min(1) })).min(1),
  /** The service this person leads (content/services.ts); picks the demonstration scene. */
  service: nonEmpty,
  ventures: z.array(ventureSchema).optional(),
  experience: z.array(experienceSchema),
  projects: z.array(projectSchema),
  /** Extra questions, on top of the ones every member page answers. */
  questions: z.array(z.object({ q: nonEmpty, a: nonEmpty })).optional(),
  socials: z.array(z.object({ platform: socialPlatformSchema, handle: nonEmpty, url: z.url() })),
  cv: z.object({ pdf: nonEmpty, preview: nonEmpty }).optional(),
  seo: z.object({ title: nonEmpty.max(70), description: nonEmpty.max(165) }),
});

export const teamSchema = z
  .array(teamMemberSchema)
  .length(5)
  .superRefine((team, ctx) => {
    const slugs = new Set(team.map((m) => m.slug));
    if (slugs.size !== team.length) {
      ctx.addIssue({ code: "custom", message: "member slugs must be unique" });
    }
    const orders = new Set(team.map((m) => m.order));
    if (orders.size !== team.length) {
      ctx.addIssue({ code: "custom", message: "member order must be unique (1–5)" });
    }
  });

const linkSchema = z.object({ label: nonEmpty, href: nonEmpty });

const sectionSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  title: nonEmpty,
  intro: orTodo(nonEmpty).optional(),
});

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const serviceSchema = z.object({
  slug,
  title: nonEmpty,
  /** One or two words, for the floating cards in the dawn sky. */
  short: nonEmpty,
  summary: orTodo(nonEmpty),
  /** Team member slug who leads this discipline. */
  lead: slug,
});

export const processStepSchema = z.object({
  title: nonEmpty,
  summary: orTodo(nonEmpty),
});

export const siteSchema = z.object({
  /** The day the home page's own text last changed (the sitemap's date for it). */
  updated: z.iso.date(),
  name: nonEmpty,
  shortName: nonEmpty,
  expansion: orTodo(nonEmpty),
  tagline: orTodo(nonEmpty),
  /** Hero headline, one entry per line; `accent` (a word in the last line) is set in italic. */
  headline: z
    .object({ lines: z.array(nonEmpty).min(1).max(4), accent: nonEmpty })
    .refine((h) => h.lines.at(-1)?.includes(h.accent), "headline.accent must be in the last line"),
  subheadline: orTodo(nonEmpty),
  /** Browser-tab and search title of the home page. */
  title: nonEmpty.max(70),
  description: orTodo(nonEmpty.max(165)),
  location: orTodo(nonEmpty),
  url: z.url(),
  themeColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  nav: z.array(linkSchema).min(1),
  cta: linkSchema,
  heroCtas: z.array(linkSchema),
  /** Home page section copy; `id` is the anchor used by the nav. */
  sections: z.object({
    manifesto: z.object({ lines: z.array(nonEmpty).min(1).max(3) }),
    team: sectionSchema,
    services: sectionSchema.extend({ ledBy: nonEmpty }),
    process: sectionSchema,
    questions: sectionSchema.extend({ items: z.array(z.object({ q: nonEmpty, a: nonEmpty })) }),
    contact: sectionSchema.extend({
      peopleTitle: nonEmpty,
      emailLabel: nonEmpty,
      whatsappLabel: nonEmpty,
      emailTerm: nonEmpty,
      phoneTerm: nonEmpty,
      /** Pre-filled WhatsApp message. */
      whatsappMessage: nonEmpty,
    }),
  }),
  /** Member page (/team/[slug]) labels; `{name}` is replaced with the first name. */
  member: z.object({
    workWith: nonEmpty,
    emailLabel: nonEmpty,
    /** Pre-filled WhatsApp message / email subject; `{name}` = member's call name. */
    whatsappMessage: nonEmpty,
    emailSubject: nonEmpty,
    breadcrumbTeam: nonEmpty,
    about: nonEmpty,
    ventures: nonEmpty,
    capabilities: nonEmpty,
    projects: nonEmpty,
    experience: nonEmpty,
    skills: nonEmpty,
    cv: nonEmpty,
    viewCv: nonEmpty,
    downloadCv: nonEmpty,
    questions: nonEmpty,
    ctaTitle: nonEmpty,
    ctaIntro: nonEmpty,
    allMembers: nonEmpty,
    saveContact: nonEmpty,
    share: nonEmpty,
    copied: nonEmpty,
    localTime: nonEmpty,
  }),
  notFound: z.object({
    pageTitle: nonEmpty,
    eyebrow: nonEmpty,
    title: nonEmpty,
    cta: linkSchema,
  }),
  /** Interface labels (navigation, footer, accessibility). */
  labels: z.object({
    skipLink: nonEmpty,
    openMenu: nonEmpty,
    menuTitle: nonEmpty,
    footerExplore: nonEmpty,
    footerTeam: nonEmpty,
    footerContact: nonEmpty,
    whatsapp: nonEmpty,
    youtube: nonEmpty,
    scrollCue: nonEmpty,
  }),
  contact: z.object({
    youtube: z.url(),
    email: z.email(),
    phone: nonEmpty,
    /** Digits only, international format, for https://wa.me/<number> */
    whatsapp: z.string().regex(/^\d{8,15}$/),
  }),
});

export type Accent = z.infer<typeof accentSchema>;
export type SocialPlatform = z.infer<typeof socialPlatformSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type ProcessStep = z.infer<typeof processStepSchema>;
