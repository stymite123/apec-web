import { services } from "@/content/services";
import { site } from "@/content/site";
import { memberQuestions, team } from "@/content/team";
import { memberUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

/** The site in plain text for AI assistants (llmstxt.org), built from the same content. */
export function GET() {
  const text = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Contact: ${site.contact.email}, WhatsApp ${site.contact.phone}`,
    "## Services",
    ...services.map((s) => {
      const lead = team.find((m) => m.slug === s.lead)!;
      return `- ${s.title}: ${s.summary} Led by [${lead.name}](${memberUrl(lead)}).`;
    }),
    "## Team",
    ...team.flatMap((member) => [
      `### [${member.name}](${memberUrl(member)}), ${member.role}`,
      member.bio,
      ...memberQuestions(member).map(({ q, a }) => `**${q}** ${a}`),
      `Profiles: ${member.socials.map((s) => s.url).join(", ")}`,
    ]),
    "## Common questions",
    ...site.sections.questions.items.map(({ q, a }) => `**${q}** ${a}`),
  ].join("\n\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
