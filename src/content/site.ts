import { siteSchema } from "./schema";

/**
 * Site-wide copy and settings. Decisions: docs/DECISIONS.md.
 * Strings marked DRAFT were written by Claude from known facts only and are
 * listed in docs/COPY_REVIEW.md for the team's approval.
 */
export const site = siteSchema.parse({
  name: "APEC Digital",
  updated: "2027-01-01",
  shortName: "APEC",
  expansion: "Agency for Professionals, Experienced & Creatives",
  tagline: "Innovate | Grow | Succeed",
  headline: {
    lines: ["Agency for", "Professionals,", "Experienced", "& Creatives"],
    accent: "Creatives",
  },
  // DRAFT
  subheadline:
    "Five specialists, one standard. Search, AI agents, websites, mobile apps and brand design, each led by the person who actually does the work.",
  title: "APEC Digital — AI Agents, Websites, Apps, SEO & Design",
  description:
    "Five specialists from Pakistan building AI agents, GoHighLevel automations, websites, mobile apps, SEO and brand design for clients worldwide. Meet the team.",
  location: "Pakistan · Remote · Worldwide",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://apecdigital.tech",
  themeColor: "#0B1233",
  nav: [
    { label: "Team", href: "/#team" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
  cta: { label: "Contact", href: "/#contact" },
  heroCtas: [
    { label: "Meet the five", href: "/#team" },
    { label: "Start a project", href: "/#contact" },
  ],
  sections: {
    // DRAFT
    manifesto: {
      lines: ["AI makes us fast.", "Specialists make it right.", "You get both."],
    },
    team: {
      id: "team",
      title: "The Five",
      intro: "One specialist for each discipline. Open a profile, or message them directly.",
    },
    services: {
      id: "services",
      title: "What we do",
      ledBy: "Led by",
    },
    process: {
      id: "process",
      title: "How we work",
    },
    questions: {
      id: "questions",
      title: "Good to know",
      items: [
        {
          q: "What is APEC Digital?",
          a: "APEC Digital is a five-person digital studio from Pakistan. It builds AI agents and automations, websites, mobile apps, SEO and brand design for clients worldwide, and each discipline is led by the specialist who does the work.",
        },
        {
          q: "Who founded APEC Digital?",
          a: "Mustafa Ishaq, an AI engineer and automation expert, founded APEC Digital. The team is Mustafa Ishaq (AI agents and automation), Muhammad Huzaifa (SEO), Hamad Alam (websites), Mian Faizyab (mobile apps) and Abdur Rahman (graphic design).",
        },
        {
          q: "Do you work with GoHighLevel?",
          a: "Yes. Mustafa Ishaq builds pipelines, calendars, funnels and follow-up automations in GoHighLevel (GHL), and connects them to the other tools you use.",
        },
        {
          q: "Can I talk to the person who will do the work?",
          a: "Yes. Every member has their own page and their own WhatsApp number, so your first message goes straight to the specialist. If you are not sure who you need, write to the studio.",
        },
        {
          q: "Do you work with clients outside Pakistan?",
          a: "Yes. The studio works remotely with clients worldwide.",
        },
      ],
    },
    contact: {
      id: "contact",
      peopleTitle: "Or go straight to the specialist",
      title: "Bring your next build to APEC.",
      // DRAFT
      intro: "Tell us what you’re building. Email or WhatsApp, whichever is easier for you.",
      emailLabel: "Email us",
      whatsappLabel: "WhatsApp us",
      emailTerm: "Email",
      phoneTerm: "Phone / WhatsApp",
      whatsappMessage: "Hi APEC Digital, I'd like to talk about a project.",
    },
  },
  member: {
    workWith: "WhatsApp {name}",
    emailLabel: "Email",
    whatsappMessage:
      "Hi {name}, I found you on the APEC Digital website and I'd like to talk about a project.",
    emailSubject: "Project enquiry for {name}",
    breadcrumbTeam: "Team",
    about: "About",
    ventures: "Building",
    capabilities: "What {name} does",
    projects: "Selected work",
    experience: "Experience",
    skills: "Skills",
    cv: "Curriculum vitae",
    viewCv: "Read the CV",
    downloadCv: "Download PDF",
    questions: "Questions",
    ctaTitle: "Have a project for {name}?",
    ctaIntro: "This goes straight to {name}, not to a form.",
    allMembers: "Meet the others",
    saveContact: "Save contact",
    share: "Share this page",
    copied: "Link copied",
    localTime: "It’s {time} in Pakistan now",
  },
  notFound: {
    pageTitle: "Page not found",
    eyebrow: "404",
    title: "This peak doesn’t exist.",
    cta: { label: "Back to home", href: "/" },
  },
  labels: {
    skipLink: "Skip to content",
    openMenu: "Open menu",
    menuTitle: "Menu",
    footerExplore: "Explore",
    footerTeam: "The five",
    footerContact: "Contact",
    whatsapp: "Studio WhatsApp",
    youtube: "YouTube",
    scrollCue: "Scroll",
  },
  contact: {
    email: "contact.apecdigital@gmail.com",
    phone: "+92 326 5698123",
    whatsapp: "923265698123",
    youtube: "https://www.youtube.com/@APECDigital",
  },
});
