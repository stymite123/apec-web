import { site } from "@/content/site";
import { getMember, team } from "@/content/team";
import { memberUrl } from "@/lib/structured-data";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => team.map((member) => ({ slug: member.slug }));

/** Commas and semicolons separate fields in a vCard, so text escapes them. */
const text = (value: string) => value.replace(/[\\,;]/g, "\\$&");

/** "Save contact": this person's own number and page, straight into the phone's contacts. */
export async function GET(_: Request, { params }: RouteContext<"/team/[slug]/contact.vcf">) {
  const member = getMember((await params).slug)!;
  const words = member.name.split(" ");
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${text(words.at(-1)!)};${text(words.slice(0, -1).join(" "))};;;`,
    `FN:${text(member.name)}`,
    `ORG:${text(site.name)}`,
    `TITLE:${text(member.role)}`,
    `TEL;TYPE=CELL:+${member.whatsapp}`,
    `URL:${memberUrl(member)}`,
    ...member.socials.map((social) => `URL:${social.url}`),
    "END:VCARD",
  ];
  return new Response(card.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${member.slug}.vcf"`,
    },
  });
}
