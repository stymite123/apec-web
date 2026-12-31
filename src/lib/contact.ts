import { site } from "@/content/site";
import { callName, type Member } from "@/content/team";

/** WhatsApp click-to-chat link with an optional pre-filled message (brief §13). */
export const whatsappHref = (message?: string, number = site.contact.whatsapp) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const fillName = (template: string, name: string) => template.replaceAll("{name}", name);

/** A chat with this member, on their own number. */
export const memberWhatsapp = (member: Member) =>
  whatsappHref(fillName(site.member.whatsappMessage, callName(member)), member.whatsapp);
