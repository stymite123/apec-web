import { GlobeIcon, MessageCircleIcon } from "lucide-react";
import { siGithub, siInstagram } from "simple-icons";

import type { SocialPlatform } from "@/content/schema";
import { callName, socialName, type Member } from "@/content/team";
import { memberWhatsapp } from "@/lib/contact";
import { cn } from "@/lib/utils";

const PATHS: Partial<Record<SocialPlatform, string>> = {
  instagram: siInstagram.path,
  github: siGithub.path,
};

export function SocialIcon({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const path = PATHS[platform];
  if (!path) return <GlobeIcon aria-hidden className={className} />;
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={path} />
    </svg>
  );
}

/** Round icon buttons to one person's own WhatsApp and profiles (44 px targets). */
export function SocialLinks({ member, className }: { member: Member; className?: string }) {
  const name = callName(member);
  const button =
    "grid size-11 place-items-center rounded-full border border-white/15 text-grey-300 transition-colors duration-200 hover:border-white/40 hover:text-white";
  return (
    <ul className={cn("flex gap-2", className)}>
      <li>
        <a
          href={memberWhatsapp(member)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${name}`}
          className={button}
        >
          <MessageCircleIcon aria-hidden className="size-4.5" />
        </a>
      </li>
      {member.socials.map((social) => (
        <li key={social.url}>
          <a
            href={social.url}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`${name} on ${socialName[social.platform]}`}
            className={button}
          >
            <SocialIcon platform={social.platform} className="size-4.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
