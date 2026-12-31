import type { Metadata } from "next";

import { Intro } from "@/components/intro/Intro";
import { Contact } from "@/components/sections/Contact";
import { Process } from "@/components/sections/Process";
import { Questions } from "@/components/sections/Questions";
import { Services } from "@/components/sections/Services";
import { TeamSection } from "@/components/sections/TeamSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { homeGraph } from "@/lib/structured-data";

/** Links shared before the rebuild (/#portfolio-hamad-alam) open that person's page. */
const OLD_LINKS = `var m=/^#portfolio-(${team.map((m) => m.slug).join("|")})$/.exec(location.hash);if(m)location.replace("/team/"+m[1])`;

/** Without scripts nothing drives the pinned scenes, so they take their resting height. */
const NO_SCRIPT = `.intro,#${site.sections.process.id} [data-track]{height:auto}.intro-manifesto,.intro-dawn{display:none}`;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Home: the 3D opening, then the five, what they do, how they work, answers, contact. */
export default function Home() {
  const { questions } = site.sections;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OLD_LINKS }} />
      <noscript>
        <style>{NO_SCRIPT}</style>
      </noscript>
      <JsonLd data={homeGraph()} />
      <Intro />
      <TeamSection />
      <Services />
      <Process />
      <Questions id={questions.id} title={questions.title} items={questions.items} />
      <Contact />
    </>
  );
}
