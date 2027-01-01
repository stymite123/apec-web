import type { Metadata } from "next";

import { Contact } from "@/components/sections/Contact";
import { Opening } from "@/components/sections/Opening";
import { Process } from "@/components/sections/Process";
import { Questions } from "@/components/sections/Questions";
import { Services } from "@/components/sections/Services";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { homeGraph } from "@/lib/structured-data";

/** Links shared before the rebuild (/#portfolio-hamad-alam) open that person's page. */
const OLD_LINKS = `var m=/^#portfolio-(${team.map((m) => m.slug).join("|")})$/.exec(location.hash);if(m)location.replace("/team/"+m[1])`;

/** Without scripts nothing drives the pinned scene, so it takes its resting height. */
const NO_SCRIPT = `#${site.sections.process.id} [data-track]{height:auto}`;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Home: the five on film, what they do, how they work, answers, contact. */
export default function Home() {
  const { questions } = site.sections;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OLD_LINKS }} />
      <noscript>
        <style>{NO_SCRIPT}</style>
      </noscript>
      <JsonLd data={homeGraph()} />
      <Opening />
      <Services />
      <Process />
      <Questions id={questions.id} title={questions.title} items={questions.items} />
      <Contact />
    </>
  );
}
