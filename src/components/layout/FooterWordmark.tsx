import Link from "next/link";

import { team } from "@/content/team";

/** The end credits: who did what, then the studio's name across the full width. */
export function FooterWordmark({ text, title }: { text: string; title: string }) {
  return (
    <div className="pt-28 md:pt-40">
      <nav aria-label={title} className="container-site">
        <ul className="grid gap-y-3 md:gap-y-1">
          {team.map((member) => (
            <li key={member.slug} className="read-word">
              <Link
                href={`/team/${member.slug}`}
                className="group grid min-h-11 items-baseline gap-x-6 md:grid-cols-2"
              >
                <span className="text-[15px] text-grey-300 md:text-right md:text-[18px]">
                  {member.role}
                </span>
                <span className="type-display text-[clamp(2.6rem,5.4vw,5.5rem)] leading-[0.95] text-star uppercase group-hover:underline">
                  {member.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p
        aria-hidden
        className="overflow-clip pt-24 text-center type-display text-[clamp(9rem,46vw,60rem)] leading-[0.78] text-star select-none"
      >
        {text}
      </p>
    </div>
  );
}
