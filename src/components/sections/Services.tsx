import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SceneStage } from "@/components/showcase/SceneStage";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getMember } from "@/content/team";
import { accentVars } from "@/lib/accent";
import { isTodo } from "@/lib/todo";

/**
 * "What we do": five full-screen chapters, each in the colour of the person who leads it,
 * with a working model of what they make. On larger screens each one slides over the last.
 */
export function Services() {
  const copy = site.sections.services;

  return (
    <section
      id={copy.id}
      data-theme="mono"
      aria-labelledby={`${copy.id}-title`}
      className="relative bg-night-950"
    >
      <h2 id={`${copy.id}-title`} className="sr-only">
        {copy.title}
      </h2>
      <ol>
        {services.map((service) => {
          const lead = getMember(service.lead)!;
          return (
            <li key={service.slug} style={accentVars(lead.accent)} className="chapter">
              <div className="container-site flex h-full flex-col justify-between gap-10 py-10 md:py-14">
                <h3 className="max-w-[11ch] type-display text-[clamp(4rem,17vw,19rem)] leading-[0.84] uppercase wide:max-w-none wide:text-[min(9.5vw,17svh)]">
                  {service.title}
                </h3>
                <div className="grid items-end gap-8 wide:grid-cols-12">
                  <SceneStage slug={service.slug} className="wide:col-span-7" />
                  <div className="wide:col-span-5">
                    {!isTodo(service.summary) && (
                      <p className="max-w-[34ch] text-[clamp(1.2rem,1.7vw,1.6rem)] leading-[1.35] font-medium">
                        {service.summary}
                      </p>
                    )}
                    <Link
                      href={`/team/${lead.slug}`}
                      className="group mt-7 inline-flex items-center gap-4 text-[16px]"
                    >
                      <span className="relative size-14 overflow-hidden rounded-[4px] bg-night-950">
                        <Image
                          src={lead.portrait.src}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover object-top"
                        />
                      </span>
                      <span>
                        <span className="block">{copy.ledBy}</span>
                        <span className="flex items-center gap-2 font-semibold group-hover:underline">
                          {lead.name}
                          <ArrowRightIcon
                            aria-hidden
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
