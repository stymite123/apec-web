import type { Metadata } from "next";

import { Intro } from "@/components/intro/Intro";
import { Contact } from "@/components/sections/Contact";
import { Process } from "@/components/sections/Process";
import { Questions } from "@/components/sections/Questions";
import { Services } from "@/components/sections/Services";
import { TeamSection } from "@/components/sections/TeamSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { homeGraph } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Home: the 3D opening, then the five, what they do, how they work, answers, contact. */
export default function Home() {
  const { questions } = site.sections;
  return (
    <>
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
