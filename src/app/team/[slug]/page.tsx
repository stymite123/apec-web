import {
  ArrowUpRightIcon,
  DownloadIcon,
  FileTextIcon,
  MailIcon,
  MessageCircleIcon,
  UserPlusIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";

import { FilmPortrait } from "@/components/member/FilmPortrait";
import { MemberKeys, ShareButton } from "@/components/member/MemberTools";
import { Questions } from "@/components/sections/Questions";
import { JsonLd } from "@/components/seo/JsonLd";
import { SceneStage } from "@/components/showcase/SceneStage";
import { LocalTime } from "@/components/ui/local-time";
import { ShapeLink } from "@/components/ui/shape-link";
import { SocialIcon } from "@/components/ui/social-links";
import type { Accent } from "@/content/schema";
import { site } from "@/content/site";
import { callName, getMember, memberQuestions, socialName, team } from "@/content/team";
import { fillName, memberWhatsapp } from "@/lib/contact";
import { profileGraph } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const member = getMember((await params).slug);
  if (!member) return {};
  const { title, description } = member.seo;
  const url = `/team/${member.slug}`;
  return {
    title,
    description,
    authors: [{ name: member.name, url }],
    alternates: { canonical: url },
    openGraph: { type: "profile", title, description, url, siteName: site.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** One quiet colour per person, used for the small things only. */
const ACCENT: Record<Accent, string> = {
  silver: "var(--color-silver-300)",
  brand: "var(--color-action-300)",
  ice: "var(--color-dawn-300)",
  cobalt: "var(--color-brand-300)",
  wine: "var(--color-rose-300)",
};

function Heading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="type-serif text-title text-balance">
      {children}
    </h2>
  );
}

/**
 * A member's page: their moving portrait, who they are in one sentence, what they do
 * with a working demonstration of it, their work, background, plain answers, and their
 * own WhatsApp and profiles. Everything comes from content/team.ts.
 */
export default async function MemberPage({ params }: PageProps<"/team/[slug]">) {
  const member = getMember((await params).slug);
  if (!member) notFound();

  const copy = site.member;
  const name = callName(member);
  const words = member.name.split(" ");
  const others = team.filter((m) => m.slug !== member.slug);
  const place = team.indexOf(member);
  const beside = (step: number) =>
    `/team/${team[(place + step + team.length) % team.length]!.slug}`;
  const quiet =
    "inline-flex min-h-11 items-center gap-2 text-star/75 hover:text-star hover:underline";
  const fill = (template: string) => fillName(template, name);

  const facts = [
    { term: "Based in", value: `${member.location}, working worldwide` },
    ...(member.ventures ?? []).map((v) => ({
      term: v.role,
      value: v.status ? `${v.name}, ${v.status.toLowerCase()}` : v.name,
    })),
    ...(member.education
      ? [{ term: member.education.degree, value: member.education.school }]
      : []),
    ...(member.languages ? [{ term: "Languages", value: member.languages.join(", ") }] : []),
  ].slice(0, 4);

  const contactButtons = (
    <div className="flex flex-wrap gap-3">
      <ShapeLink href={memberWhatsapp(member)} external>
        <MessageCircleIcon aria-hidden className="size-4.5" />
        {fill(copy.workWith)}
      </ShapeLink>
      {member.socials.map((social) => (
        <ShapeLink key={social.url} href={social.url} external variant="outline" className="px-6">
          <SocialIcon platform={social.platform} className="size-4.5" />
          {socialName[social.platform]}
        </ShapeLink>
      ))}
    </div>
  );

  return (
    <article style={{ "--who": ACCENT[member.accent] } as CSSProperties}>
      <JsonLd data={profileGraph(member)} />
      <MemberKeys previous={beside(-1)} next={beside(1)} />

      <header
        data-theme="mono"
        className="relative isolate -mt-(--nav-height) overflow-hidden bg-studio-950 pt-[46svh] wide:flex wide:min-h-svh wide:flex-col wide:justify-end wide:pt-(--nav-height)"
      >
        <FilmPortrait
          {...member.film}
          name={`person-${member.slug}`}
          alt={`${member.name}, ${member.role}`}
          labels={{ play: "Play the portrait", pause: "Pause the portrait" }}
        />
        <div className="relative z-10 container-site">
          <h1
            className={cn(
              "type-serif text-star",
              // Long first names step down so they never reach the face.
              words.some((word) => word.length > 7)
                ? "text-[clamp(4rem,min(9vw,17svh),9.5rem)]"
                : "text-[clamp(4rem,min(11.5vw,21svh),12rem)]",
              // After the size: a later text size would cancel it.
              "leading-[0.86]",
            )}
          >
            {[words.slice(0, -1).join(" "), words.at(-1)].map((part, i) => (
              <span key={part} className="hero-line" style={{ "--i": i * 2 } as CSSProperties}>
                <span>{part} </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 text-[19px] font-medium text-(--who) md:text-[22px]">{member.role}</p>
          <p className="mt-3 max-w-[38ch] text-lead text-star/85">{member.headline}</p>
          <div className="mt-8">{contactButtons}</div>
        </div>
        <dl className="relative z-10 container-site mt-12 grid grid-cols-2 gap-x-8 md:mt-14 lg:flex">
          {facts.map((fact) => (
            <div key={fact.term} className="border-t border-white/15 py-5 lg:flex-1">
              <dt className="text-[14px] text-grey-400">{fact.term}</dt>
              <dd className="mt-1 text-[15px] text-star md:text-[16px]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section
        data-theme="mono"
        aria-labelledby="about"
        className="bg-studio-950 py-24 text-star md:py-32"
      >
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading id="about">{copy.about}</Heading>
          </div>
          <p className="max-w-[36ch] type-serif text-[clamp(1.5rem,2.3vw,2.25rem)] leading-[1.35] tracking-[-0.015em] text-star/90 sm:max-w-[46ch] lg:col-span-8">
            {member.bio.split(" ").map((word, i) => (
              <span key={i} className="read-word">
                {word}{" "}
              </span>
            ))}
          </p>
        </div>

        {member.ventures && (
          <div className="container-site mt-20 md:mt-28">
            <ul aria-label={copy.ventures} className="grid gap-4 md:grid-cols-2">
              {member.ventures.map((venture) => (
                <li key={venture.name} className="rounded-[16px] bg-studio-900 p-7 md:p-10">
                  <p className="flex flex-wrap items-center gap-x-3 text-[15px] text-(--who)">
                    {venture.role}
                    {venture.status && <span className="text-grey-400">{venture.status}</span>}
                  </p>
                  <h3 className="mt-4 type-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-none">
                    {venture.name}
                  </h3>
                  <p className="mt-5 max-w-[48ch] leading-[1.65] text-grey-300">
                    {venture.summary}
                  </p>
                  {venture.name !== site.name && (
                    <a
                      href={venture.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-medium hover:underline"
                    >
                      {new URL(venture.href).host}
                      <ArrowUpRightIcon aria-hidden className="size-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <p
        aria-hidden
        data-theme="mono"
        className="overflow-clip bg-studio-950 pb-20 type-serif text-[clamp(4.5rem,15vw,13rem)] leading-none whitespace-nowrap text-(--who) select-none md:pb-28"
      >
        <span className="pass-by inline-block">
          {member.capabilities.map((item) => item.title).join("  /  ")}
        </span>
      </p>

      <section
        data-theme="paper"
        aria-labelledby="capabilities"
        className="bg-paper py-24 text-ink md:py-32"
      >
        <div className="container-site">
          <Heading id="capabilities">{fill(copy.capabilities)}</Heading>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <SceneStage
              slug={member.service}
              className="[--z:0.44] min-[440px]:[--z:0.5] sm:[--z:0.74] md:[--z:0.9] lg:sticky lg:top-28 lg:col-span-7 lg:[--z:0.68] xl:[--z:0.9] 2xl:[--z:0.96]"
            />
            <ul className="border-b border-ink/12 lg:col-span-5">
              {member.capabilities.map((item) => (
                <li key={item.title} className="border-t border-ink/12 py-6">
                  <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-2 max-w-[48ch] leading-[1.6] text-ink-600">{item.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {member.projects.length > 0 && (
        <section
          data-theme="graphite"
          aria-labelledby="projects"
          className="bg-graphite-950 py-24 text-graphite-100 md:py-32"
        >
          <div className="container-site">
            <Heading id="projects">{copy.projects}</Heading>
            <ul className="mt-12 border-b border-white/12">
              {member.projects.map((project) => (
                <li
                  key={project.title}
                  className="grid gap-x-10 gap-y-2 border-t border-white/12 py-8 lg:grid-cols-12 lg:items-baseline"
                >
                  <h3 className="type-serif text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] lg:col-span-5">
                    {project.title}
                  </h3>
                  <div className="lg:col-span-5">
                    <p className="max-w-[56ch] leading-[1.65] text-graphite-100/80">
                      {project.summary}
                    </p>
                    <p className="mt-2 text-[14px] text-grey-400">{project.stack}</p>
                  </div>
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 font-medium text-(--who) hover:underline lg:col-span-2 lg:justify-self-end"
                    >
                      {project.link.label}
                      <ArrowUpRightIcon aria-hidden className="size-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        data-theme="mono"
        aria-labelledby="background"
        className="bg-studio-950 pt-24 text-star md:pt-32"
      >
        <div className="container-site grid gap-16 lg:grid-cols-12">
          {member.experience.length > 0 && (
            <div className="lg:col-span-7">
              <Heading id="background">{copy.experience}</Heading>
              <ol className="mt-10 border-b border-white/12">
                {member.experience.map((role) => (
                  <li
                    key={`${role.title}-${role.org}`}
                    className="grid gap-x-8 gap-y-1 border-t border-white/12 py-6 sm:grid-cols-[9rem_1fr]"
                  >
                    <p className="text-[15px] text-grey-400">{role.period}</p>
                    <div>
                      <h3 className="text-[19px] font-medium">
                        {role.title}
                        {role.org && <span className="text-grey-400">, {role.org}</span>}
                      </h3>
                      <p className="mt-2 max-w-[56ch] leading-[1.6] text-grey-300">
                        {role.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className={member.experience.length > 0 ? "lg:col-span-5" : "lg:col-span-8"}>
            <Heading id={member.experience.length > 0 ? "skills" : "background"}>
              {copy.skills}
            </Heading>
            <dl className="mt-10 border-b border-white/12">
              {member.skills.map((group) => (
                <div key={group.name} className="border-t border-white/12 py-6">
                  <dt className="text-[15px] text-grey-400">{group.name}</dt>
                  <dd className="mt-2 text-[17px] leading-[1.6]">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          {member.cv && (
            <div
              className={
                member.experience.length > 0
                  ? "flex flex-wrap items-center gap-8 lg:col-span-12"
                  : "lg:col-span-4 lg:pt-28"
              }
            >
              <Image
                src={member.cv.preview}
                alt={`First page of ${name}'s CV`}
                width={180}
                height={240}
                className="aspect-3/4 w-36 rounded-[6px] bg-white object-cover object-top"
              />
              <div className="mt-6 lg:mt-0">
                <h3 className="type-serif text-[28px] lg:mt-6">{copy.cv}</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <ShapeLink href={member.cv.pdf} external variant="outline" className="px-6">
                    <FileTextIcon aria-hidden className="size-4.5" />
                    {copy.viewCv}
                  </ShapeLink>
                  <a
                    href={member.cv.pdf}
                    download={`${member.slug}-CV.pdf`}
                    className="inline-flex h-12 items-center gap-2 px-2 type-ui text-[16px] hover:underline"
                  >
                    <DownloadIcon aria-hidden className="size-4.5" />
                    {copy.downloadCv}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Questions title={copy.questions} items={memberQuestions(member)} />

      <section
        id="contact"
        data-theme="night"
        aria-labelledby="contact-title"
        className="bg-[radial-gradient(ellipse_at_95%_80%,rgb(72_20_35/0.6),transparent_60%),linear-gradient(135deg,var(--color-night-900),var(--color-oxblood-900))] py-28 text-star md:py-36"
      >
        <div className="container-site">
          <h2
            id="contact-title"
            className="max-w-[13ch] type-serif text-display leading-[0.94] text-balance"
          >
            {fill(copy.ctaTitle)}
          </h2>
          <p className="mt-8 text-lead text-star/75">{fill(copy.ctaIntro)}</p>
          <p className="mt-2 type-serif text-[clamp(1.9rem,4vw,3.4rem)] tabular-nums">
            <a href={`tel:+${member.whatsapp}`} className="hover:underline">
              {member.phone}
            </a>
          </p>
          <div className="mt-8">{contactButtons}</div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <a
              href={`mailto:${site.contact.email}?subject=${encodeURIComponent(fill(copy.emailSubject))}`}
              className={quiet}
            >
              <MailIcon aria-hidden className="size-4.5" />
              {site.contact.email}
            </a>
            <a href={`/team/${member.slug}/contact.vcf`} className={quiet}>
              <UserPlusIcon aria-hidden className="size-4.5" />
              {copy.saveContact}
            </a>
            <ShareButton
              title={`${member.name}, ${member.role}`}
              labels={{ share: copy.share, copied: copy.copied }}
              className={quiet}
            />
          </div>
          <p className="mt-6 min-h-6 text-[15px] text-star/60">
            <LocalTime template={copy.localTime} />
          </p>
        </div>
      </section>

      <nav
        aria-label={copy.allMembers}
        data-theme="mono"
        className="bg-studio-950 py-20 text-star md:py-24"
      >
        <div className="container-site">
          <p className="type-serif text-[clamp(1.75rem,3vw,2.75rem)]">{copy.allMembers}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/team/${other.slug}`} className="group block">
                  <ViewTransition name={`person-${other.slug}`} share="person" default="none">
                    <span className="relative block aspect-4/5 overflow-hidden rounded-[10px] bg-studio-900">
                      <Image
                        src={other.portrait.src}
                        alt={other.portrait.alt}
                        fill
                        sizes="(min-width: 1024px) 22vw, 46vw"
                        className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                      />
                    </span>
                  </ViewTransition>
                  <span className="mt-4 block type-serif text-[22px] leading-tight group-hover:underline">
                    {other.name}
                  </span>
                  <span className="mt-1 block text-[15px] text-grey-400">{other.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </article>
  );
}
