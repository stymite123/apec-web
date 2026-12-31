import { teamSchema, type SocialPlatform } from "./schema";

/**
 * The five. Facts only, from each member's CV and Mustafa's instructions of 2026-12-31
 * (DECISIONS). Contact details are each person's own and are shown on purpose.
 */
const portrait = (slug: string, name: string, role: string) => ({
  src: `/team/${slug}.jpg`,
  alt: `${name}, ${role}`,
});

const instagram = (handle: string) => ({
  platform: "instagram" as const,
  handle: `@${handle}`,
  url: `https://www.instagram.com/${handle}/`,
});

const github = (handle: string) => ({
  platform: "github" as const,
  handle,
  url: `https://github.com/${handle}`,
});

const website = (host: string) => ({
  platform: "website" as const,
  handle: host,
  url: `https://${host}`,
});

const BKUC = "Bacha Khan University, Charsadda";

export const team = teamSchema
  .parse([
    {
      slug: "muhammad-huzaifa",
      updated: "2026-12-31",
      order: 1,
      name: "Muhammad Huzaifa",
      callName: "Huzaifa",
      role: "SEO & ML Engineer",
      answer:
        "Muhammad Huzaifa is an SEO expert from Charsadda, Pakistan, with more than two years of hands-on work in keyword research, on-page optimisation, technical audits and link building.",
      headline: "Search visibility you can measure, from first audit to final report.",
      bio: "Muhammad Huzaifa leads search at APEC Digital. The work covers the whole of SEO: finding the words customers really use, fixing the pages that should answer them, clearing the technical faults that hold a site back, and earning links that count. Two years as an SEO specialist at SA Digital, including work with international companies, shaped the habit behind it all: turn the data into a clear report, then do what the report says.",
      accent: "silver",
      portrait: portrait("muhammad-huzaifa", "Muhammad Huzaifa", "SEO & ML Engineer"),
      film: { video: "/a/516f44a2a3.mp4", poster: "/a/8297fd8903.jpg", face: 0.55, focusWide: 12 },
      location: "Charsadda, Pakistan",
      whatsapp: "923144116099",
      phone: "+92 314 4116099",
      languages: ["Pashto", "Urdu", "English"],
      education: { degree: "BS Computer Science", school: BKUC, note: "2026" },
      service: "seo",
      capabilities: [
        {
          title: "Technical audits",
          summary:
            "Full crawls with Screaming Frog and SEO Site Checkup, then a short list of what to fix first.",
        },
        {
          title: "Keyword research and on-page SEO",
          summary:
            "Pages matched to what people search for, with Rank Math, clean structure and schema markup.",
        },
        {
          title: "Link building and competitor analysis",
          summary:
            "Ahrefs research on who ranks and why, followed by outreach that closes the gap.",
        },
        {
          title: "Local SEO",
          summary: "Google Business Profile and local search, for businesses that serve a place.",
        },
      ],
      skills: [
        { name: "SEO tools", items: ["Rank Math", "Ahrefs", "Screaming Frog", "SEO Site Checkup"] },
        {
          name: "Core SEO",
          items: [
            "Keyword research",
            "On-page SEO",
            "Technical audits",
            "Link building",
            "Local SEO",
            "Google Business Profile",
            "Schema markup",
          ],
        },
        {
          name: "Reporting",
          items: ["Client reporting", "Competitor analysis", "Performance tracking"],
        },
        {
          name: "Design",
          items: ["Canva", "Photoshop", "Social media graphics", "YouTube thumbnails"],
        },
      ],
      experience: [
        {
          period: "1 year",
          title: "SEO Expert",
          org: "APEC Digital",
          summary:
            "Keyword research, on-page optimisation, technical site audits, link building and performance reporting.",
        },
        {
          period: "2 years",
          title: "SEO Specialist",
          org: "SA Digital",
          summary:
            "Rank Math on-page work, audits with Screaming Frog and SEO Site Checkup, Ahrefs competitor analysis, backlink outreach and client reports.",
        },
      ],
      projects: [],
      socials: [instagram("muhammadhuzaifa687")],
      cv: { pdf: "/cv/muhammad-huzaifa-CV.pdf", preview: "/a/9ddcda3b0d.webp" },
      seo: {
        title: "Muhammad Huzaifa — SEO Expert & ML Engineer",
        description:
          "Muhammad Huzaifa is an SEO expert in Pakistan: technical audits, keyword research, on-page SEO, link building and local SEO. Message him directly on WhatsApp.",
      },
    },
    {
      slug: "mustafa-ishaq",
      updated: "2026-12-31",
      order: 2,
      name: "Mustafa Ishaq",
      role: "AI Engineer & Automation Expert",
      answer:
        "Mustafa Ishaq is an AI engineer and automation expert from Pakistan. He is the founder of APEC Digital and a co-founder of Signalward, and builds AI agents, GoHighLevel systems, websites and apps.",
      headline: "AI agents, automations, websites and apps that take work off your team.",
      bio: "Mustafa Ishaq is an AI engineer, automation expert and founder. He started APEC Digital to put five specialists behind one standard, and he is a co-founder of Signalward, a market research product that is launching soon. His work is practical: AI agents that answer, sort and follow up, GoHighLevel systems that keep every lead moving, and the websites and apps that sit around them. He also works as an AI engineer for a bank in the United States, and takes on freelance and contract projects for clients anywhere.",
      accent: "brand",
      portrait: portrait("mustafa-ishaq", "Mustafa Ishaq", "AI Engineer & Automation Expert"),
      film: { video: "/a/8305ee3735.mp4", poster: "/a/4428ffc624.jpg", face: 0.525, focusWide: 54 },
      location: "Pakistan",
      whatsapp: "923165792776",
      phone: "+92 316 5792776",
      education: { degree: "Bachelor of Computer Science", school: BKUC },
      service: "ai-agents",
      ventures: [
        {
          name: "APEC Digital",
          role: "Founder",
          summary:
            "The studio behind this site: search, AI agents, websites, mobile apps and brand design, each led by the specialist who does the work.",
          href: "https://apecdigital.tech",
        },
        {
          name: "Signalward",
          role: "Co-founder",
          status: "Launching soon",
          summary:
            "Market research you can check. Signalward turns public market data into a short daily read: which stocks and sectors are strong, how healthy the market is, and where the economy sits.",
          href: "https://signalwardlabs.com",
        },
      ],
      capabilities: [
        {
          title: "AI agents",
          summary:
            "Assistants that read, decide and act: answering messages, qualifying leads, drafting replies and updating your systems, with a person in control of what matters.",
        },
        {
          title: "Automation",
          summary:
            "Workflows and API integrations that connect the tools you already use, so nobody copies and pastes between them.",
        },
        {
          title: "GoHighLevel (GHL)",
          summary:
            "Pipelines, calendars, funnels and follow-up sequences, set up so your own team can run them.",
        },
        {
          title: "Websites",
          summary: "Fast, custom sites built to be found and to turn visits into conversations.",
        },
        {
          title: "Apps",
          summary: "Web and mobile apps, from a first working version to launch.",
        },
      ],
      skills: [
        { name: "AI engineering", items: ["AI agents", "Python", "Claude Code", "OpenClaw"] },
        {
          name: "Automation and CRM",
          items: ["GoHighLevel", "Workflow automation", "CRM automation", "API integrations"],
        },
        {
          name: "Web and apps",
          items: ["Websites", "Web apps", "Mobile apps", "Next.js", "TypeScript"],
        },
      ],
      experience: [
        {
          period: "Now",
          title: "AI Engineer",
          org: "Banking, United States",
          summary: "AI engineering for a bank in the United States, working remotely.",
        },
        {
          period: "Now",
          title: "Founder",
          org: "APEC Digital",
          summary: "Leads the studio and its AI agents and automation work.",
        },
        {
          period: "Launching soon",
          title: "Co-founder",
          org: "Signalward",
          summary: "A daily market research product built from public data.",
        },
        {
          period: "Ongoing",
          title: "Freelancer and contractor",
          summary: "Automations, websites and apps for clients worldwide.",
        },
      ],
      projects: [
        {
          title: "apecdigital.tech",
          stack: "Next.js · TypeScript · Three.js",
          summary:
            "The site you are on: a real-time 3D opening, live demonstrations of each service and a full profile for every member. The code is public.",
          link: { label: "See the code", href: "https://github.com/stymite123/apec-web" },
        },
      ],
      questions: [
        {
          q: "What is Signalward?",
          a: "Signalward is a market research product co-founded by Mustafa Ishaq that is launching soon. It turns public market data into a short daily read for individual investors. It is a research tool: it does not manage money or place trades.",
        },
        {
          q: "Does Mustafa Ishaq work with GoHighLevel?",
          a: "Yes. Mustafa is a GoHighLevel (GHL) expert and builds pipelines, calendars, funnels and follow-up automations in it, along with the AI agents and integrations around them.",
        },
      ],
      socials: [instagram("mustafaishaq_444"), github("stymite123")],
      seo: {
        title: "Mustafa Ishaq — AI Engineer, Automation & GHL Expert",
        description:
          "Mustafa Ishaq is an AI engineer, automation and GoHighLevel expert from Pakistan, founder of APEC Digital and co-founder of Signalward. Message him on WhatsApp.",
      },
    },
    {
      slug: "hamad-alam",
      updated: "2026-12-31",
      order: 3,
      name: "Hamad Alam",
      role: "Web Developer",
      answer:
        "Hamad Alam is a full-stack web developer from Charsadda, Pakistan, who builds modern, responsive websites and web applications with React, Next.js, Node.js and TypeScript.",
      headline: "Websites that load fast, read clearly and are easy to keep up to date.",
      bio: "Hamad Alam builds the websites at APEC Digital. A full-stack developer since 2022, Hamad works across the whole stack: responsive interfaces in React and Next.js, APIs in Node.js, and databases from PostgreSQL to MongoDB. The aim is the same on every project: turn an idea into a site that looks clean, runs smoothly and is easy for people to use. A second role in digital marketing adds SEO and analytics to the build.",
      accent: "ice",
      portrait: portrait("hamad-alam", "Hamad Alam", "Web Developer"),
      film: { video: "/a/c4666fb550.mp4", poster: "/a/474ea38dfd.jpg", face: 0.62, focusWide: 70 },
      location: "Charsadda, Pakistan",
      whatsapp: "923288559926",
      phone: "+92 328 8559926",
      education: { degree: "BS Computer Science", school: BKUC, note: "2022–2026" },
      service: "web",
      capabilities: [
        {
          title: "Websites",
          summary: "Responsive sites with clean design, accessible markup and quick loading.",
        },
        {
          title: "Web applications",
          summary: "Dashboards, shops and tools with accounts, payments and live data.",
        },
        {
          title: "APIs and databases",
          summary: "Node.js back ends with PostgreSQL, Supabase, Firebase or MongoDB behind them.",
        },
        {
          title: "SEO and analytics",
          summary: "Search basics, tracking and performance built in from the start.",
        },
      ],
      skills: [
        {
          name: "Frontend",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Tailwind CSS",
            "GSAP",
            "Three.js",
          ],
        },
        {
          name: "Backend and data",
          items: [
            "Node.js",
            "Express",
            "Supabase",
            "PostgreSQL",
            "Firebase",
            "MongoDB",
            "Prisma",
            "Redis",
            "Python",
          ],
        },
        { name: "Mobile and desktop", items: ["Android", "Expo", "Electron"] },
        { name: "Shipping", items: ["Git", "Docker", "Vercel", "Cloudflare", "Figma"] },
      ],
      experience: [
        {
          period: "Jun 2022 – present",
          title: "Full-Stack Web Developer",
          org: "Digital Solutions Agency",
          summary:
            "Responsive websites and applications, reusable interfaces, API and database integrations, accessibility and performance.",
        },
        {
          period: "Mar 2024 – present",
          title: "Digital Marketing Specialist",
          org: "Digital Growth Agency",
          summary: "Digital campaigns, SEO, social media and analytics.",
        },
      ],
      projects: [
        {
          title: "NexaFlow",
          stack: "Live website",
          summary: "A multilingual platform site, designed, built and deployed.",
          link: { label: "Open the site", href: "https://second-one-silk.vercel.app" },
        },
        {
          title: "Personal portfolio",
          stack: "Live website",
          summary: "An animated, cinematic portfolio, designed and built from scratch.",
          link: { label: "Open the site", href: "https://hamadalamportfolio.vercel.app" },
        },
        {
          title: "ShopSphere",
          stack: "Next.js · TypeScript · Tailwind CSS · Stripe",
          summary: "E-commerce platform with product listings, shopping carts and secure payments.",
        },
        {
          title: "TaskFlow",
          stack: "React · Node.js · Express · MongoDB",
          summary: "Task management application with authentication and project tracking.",
        },
        {
          title: "SocialPilot",
          stack: "React · Supabase · Chart.js · REST APIs",
          summary: "Marketing dashboard for campaign analytics and audience engagement.",
        },
        {
          title: "PixelCraft AI",
          stack: "React · OpenAI API · TypeScript",
          summary: "Creative platform for generating visual concepts and interactive designs.",
        },
      ],
      socials: [
        instagram("its_me_hamadalam"),
        github("HamadAlam311"),
        website("hamadalamportfolio.vercel.app"),
      ],
      cv: { pdf: "/cv/hamad-alam-CV.pdf", preview: "/a/854bd9f90e.webp" },
      seo: {
        title: "Hamad Alam — Full-Stack Web Developer",
        description:
          "Hamad Alam is a full-stack web developer in Pakistan building fast websites and web apps with React, Next.js, Node.js and TypeScript. See the work and get in touch.",
      },
    },
    {
      slug: "mian-faizyab",
      updated: "2026-12-31",
      order: 4,
      name: "Mian Faizyab",
      callName: "Faizyab",
      role: "App Developer",
      answer:
        "Mian Faizyab is an app developer from Peshawar, Pakistan, who builds mobile apps with Flutter and Dart and works on machine learning and computer vision projects.",
      headline: "Mobile apps, from first prototype to release.",
      bio: "Mian Faizyab builds the mobile apps at APEC Digital. A computer science graduate, Faizyab works in Flutter, Dart, Kotlin and Java, and brings a second skill that few app developers have: machine learning. The final-year project trained deep learning models to find deforestation in satellite images. The focus is on clean code, working closely with the people who will use the app, and improving the build with every version.",
      accent: "cobalt",
      portrait: portrait("mian-faizyab", "Mian Faizyab", "App Developer"),
      film: { video: "/a/4a9e670b38.mp4", poster: "/a/6eef4dc7c5.jpg", face: 0.58, focusWide: 34 },
      location: "Peshawar, Pakistan",
      whatsapp: "923038654840",
      phone: "+92 303 8654840",
      languages: ["Pashto", "Urdu", "English"],
      education: { degree: "BS Computer Science", school: BKUC, note: "Graduated" },
      service: "mobile-apps",
      capabilities: [
        {
          title: "Mobile apps",
          summary: "Flutter and Dart apps that run on Android and iPhone from one codebase.",
        },
        {
          title: "Machine learning",
          summary: "Computer vision and deep learning models, trained, tested and refined.",
        },
        {
          title: "Chatbots and automation",
          summary: "Telegram bots and AI agent systems that reply and act on their own.",
        },
        {
          title: "Responsive web",
          summary: "Interactive front ends that work as well on a phone as on a desktop.",
        },
      ],
      skills: [
        { name: "App development", items: ["Flutter", "Dart", "Kotlin", "Java", "Node.js"] },
        {
          name: "AI and machine learning",
          items: ["Machine learning", "Deep learning", "Computer vision", "Agentic AI systems"],
        },
        { name: "Web", items: ["HTML", "CSS", "JavaScript", "Responsive web"] },
        { name: "Data", items: ["Data preprocessing", "Model evaluation", "Telegram bots"] },
      ],
      experience: [],
      projects: [
        {
          title: "Deforestation detection from satellite images",
          stack: "Final-year project · Deep learning",
          summary:
            "Built and evaluated deep learning models that find deforestation patterns in satellite images, from image preparation to training and testing.",
        },
        {
          title: "Telegram chatbot",
          stack: "Personal project · Automation",
          summary: "A working Telegram chatbot that replies to users automatically.",
        },
        {
          title: "Moving-average crossover backtest",
          stack: "Python · vectorbt · yfinance",
          summary:
            "Tested a 10/50-day crossover on 2023 Apple data against buy-and-hold, and explained why it underperformed.",
        },
        {
          title: "TradingAgents, set up locally",
          stack: "Open-source framework · Python",
          summary:
            "Ran the multi-agent LLM framework for market-analysis research, with analyst, researcher, trader and risk agents.",
        },
      ],
      socials: [instagram("faizi__1928")],
      cv: { pdf: "/cv/mian-faizyab-CV.pdf", preview: "/a/e40d5a358f.webp" },
      seo: {
        title: "Mian Faizyab — Flutter & Mobile App Developer",
        description:
          "Mian Faizyab is a mobile app developer in Peshawar, Pakistan, building Flutter apps and machine learning projects. See the work and message directly on WhatsApp.",
      },
    },
    {
      slug: "abdur-rahman",
      updated: "2026-12-31",
      order: 5,
      name: "Abdur Rahman",
      callName: "Abdur Rahman",
      role: "Graphic Designer",
      answer:
        "Abdur Rahman is a graphic designer from Peshawar, Pakistan, with more than two years in branding and social media design and more than four in photo and video editing.",
      headline: "Brand and graphic design that keep every touchpoint consistent.",
      bio: "Abdur Rahman designs what people see first. The work runs from brand identity and social media design to posters, thumbnails and promotional graphics, backed by more than four years of photo retouching, colour grading and video editing in Premiere Pro and CapCut. The style is clean and modern, and the test is simple: every piece should look like it belongs to the same brand, wherever it appears.",
      accent: "wine",
      portrait: portrait("abdur-rahman", "Abdur Rahman", "Graphic Designer"),
      film: { video: "/a/c257a3e3f0.mp4", poster: "/a/38f8630d1f.jpg", face: 0.56, focusWide: 40 },
      location: "Peshawar, Pakistan",
      whatsapp: "923085388563",
      phone: "+92 308 5388563",
      languages: ["Pashto", "Urdu", "English"],
      education: { degree: "BS Computer Science", school: BKUC, note: "2022–2026" },
      service: "brand-design",
      capabilities: [
        {
          title: "Brand identity",
          summary: "Logos, colours and materials that hold together everywhere they are used.",
        },
        {
          title: "Social media design",
          summary: "Posts, posters and thumbnails made to be noticed and understood quickly.",
        },
        {
          title: "Photo editing",
          summary: "Retouching, colour correction and background work that stays natural.",
        },
        {
          title: "Video editing",
          summary: "Cuts, colour and captions in Premiere Pro, CapCut and Edits.",
        },
      ],
      skills: [
        {
          name: "Design and identity",
          items: [
            "Graphic design",
            "Branding",
            "Social media design",
            "Posters and thumbnails",
            "Promotional graphics",
            "AI-assisted design",
          ],
        },
        {
          name: "Image editing",
          items: [
            "Photo retouching",
            "Image enhancement",
            "Colour correction and grading",
            "Background removal",
          ],
        },
        { name: "Video and 3D", items: ["Premiere Pro", "CapCut", "Edits", "3D art"] },
      ],
      experience: [
        {
          period: "2+ years",
          title: "Graphic Designer",
          summary:
            "Social media designs, posters, thumbnails, branding materials and promotional graphics.",
        },
        {
          period: "4+ years",
          title: "Image Editor",
          summary:
            "Photo retouching, image enhancement, colour correction and grading, and background work.",
        },
        {
          period: "4+ years",
          title: "Video Editor",
          summary: "Editing with Premiere Pro, CapCut and Edits.",
        },
      ],
      projects: [],
      socials: [instagram("abdur__rahman646")],
      cv: { pdf: "/cv/abdur-rahman-CV.pdf", preview: "/a/a0b102b955.webp" },
      seo: {
        title: "Abdur Rahman — Graphic Designer & Video Editor",
        description:
          "Abdur Rahman is a graphic designer in Peshawar, Pakistan: branding, social media design, photo retouching and video editing. Message directly on WhatsApp.",
      },
    },
  ])
  .sort((a, b) => a.order - b.order);

export type Member = (typeof team)[number];

export const callName = (member: Member) => member.callName ?? member.name.split(" ")[0]!;

export const getMember = (slug: string) => team.find((member) => member.slug === slug);

/** Display names for the platforms in use. */
export const socialName: Record<SocialPlatform, string> = {
  instagram: "Instagram",
  github: "GitHub",
  linkedin: "LinkedIn",
  website: "Website",
};

/** The questions a member page answers in plain text (also its FAQ structured data). */
export const memberQuestions = (member: Member) => [
  { q: `Who is ${member.name}?`, a: member.answer },
  {
    q: `What does ${member.name} do?`,
    a: member.capabilities.map((item) => `${item.title}: ${item.summary}`).join(" "),
  },
  ...(member.questions ?? []),
  {
    q: `How do I contact ${member.name}?`,
    a: `Message ${callName(member)} on WhatsApp at ${member.phone}, or on ${member.socials
      .map((s) => `${socialName[s.platform]} (${s.handle})`)
      .join(" and ")}. Projects are done remotely for clients worldwide.`,
  },
];
