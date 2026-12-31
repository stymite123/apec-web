import { MailIcon, MessageCircleIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ShapeLink } from "@/components/ui/shape-link";
import { SocialLinks } from "@/components/ui/social-links";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { whatsappHref } from "@/lib/contact";

/**
 * Contact: the studio's own email and WhatsApp on the left, and on the right each of
 * the five with their own number and profiles (Mustafa 2026-12-31).
 */
export function Contact() {
  const copy = site.sections.contact;
  const { email, phone, whatsapp } = site.contact;

  return (
    <section
      id={copy.id}
      data-theme="night"
      aria-labelledby={`${copy.id}-title`}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_95%_80%,rgb(72_20_35/0.6),transparent_60%),linear-gradient(135deg,var(--color-night-900),var(--color-oxblood-900))]"
    >
      <div className="container-site grid gap-16 py-28 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-7">
          <h2
            id={`${copy.id}-title`}
            className="max-w-[11ch] type-serif text-display leading-[0.94] text-star"
          >
            {copy.title}
          </h2>
          <p className="mt-8 max-w-[40ch] text-lead text-star/75">{copy.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ShapeLink href={whatsappHref(copy.whatsappMessage)} external>
              <MessageCircleIcon aria-hidden className="size-4.5" />
              {copy.whatsappLabel}
            </ShapeLink>
            <ShapeLink href={`mailto:${email}`} variant="outline">
              <MailIcon aria-hidden className="size-4.5" />
              {copy.emailLabel}
            </ShapeLink>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
            <div>
              <dt className="text-[14px] text-star/60">{copy.emailTerm}</dt>
              <dd className="text-[17px] text-star">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-11 items-center break-all hover:underline"
                >
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] text-star/60">{copy.phoneTerm}</dt>
              <dd className="text-[17px] text-star tabular-nums">
                <a
                  href={`tel:+${whatsapp}`}
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <h3 className="text-[17px] font-medium text-star/75">{copy.peopleTitle}</h3>
          <ul className="mt-5 border-b border-white/12">
            {team.map((member) => (
              <li
                key={member.slug}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/12 py-4"
              >
                <Link
                  href={`/team/${member.slug}`}
                  className="group flex min-w-0 flex-1 basis-52 items-center gap-4"
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-studio-900">
                    <Image
                      src={member.portrait.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-medium text-star group-hover:underline">
                      {member.name}
                    </span>
                    <span className="mt-0.5 block text-[14px] text-star/60">{member.role}</span>
                  </span>
                </Link>
                <SocialLinks member={member} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
