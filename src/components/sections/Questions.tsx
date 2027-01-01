import { PlusIcon } from "lucide-react";

import { JsonLd } from "@/components/seo/JsonLd";
import { faqPage } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

/**
 * Plain questions with plain answers, for visitors and for the engines that quote them.
 * Native <details>, so every answer is in the HTML and works without JavaScript.
 */
export function Questions({
  title,
  items,
  id = "questions",
  className,
}: {
  title: string;
  items: { q: string; a: string }[];
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-theme="mono"
      aria-labelledby={`${id}-title`}
      className={cn("relative bg-studio-950 py-24 md:py-32", className)}
    >
      <JsonLd data={faqPage(items)} />
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <h2 id={`${id}-title`} className="type-serif text-title text-star uppercase lg:col-span-4">
          {title}
        </h2>
        <div className="border-b border-white/12 lg:col-span-8">
          {items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-t border-white/12">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-medium text-star md:text-[20px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <PlusIcon
                  aria-hidden
                  className="size-5 shrink-0 text-grey-400 transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[68ch] pb-7 text-[16px] leading-[1.7] text-grey-300">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
