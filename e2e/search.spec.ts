import { expect, test } from "@playwright/test";

import { memberQuestions, team } from "../src/content/team";

/**
 * What search engines and AI assistants read: the served HTML, with no JavaScript run.
 * Every member page needs one H1 with the full name, a title that starts with it, its
 * own description, a canonical address, indexing allowed, and structured data whose
 * references all resolve.
 */
type Node = Record<string, unknown> & { "@id"?: string; "@type"?: string | string[] };

const jsonLd = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1]!) as { "@graph"?: Node[] } & Node,
  );

const refs = (value: unknown, out: string[] = []): string[] => {
  if (Array.isArray(value)) value.forEach((v) => refs(v, out));
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (Object.keys(o).length === 1 && typeof o["@id"] === "string") out.push(o["@id"]);
    else Object.values(o).forEach((v) => refs(v, out));
  }
  return out;
};

const descriptions = new Set<string>();

for (const member of team) {
  test(`${member.name}: served HTML is findable`, async ({ request }) => {
    const html = await (await request.get(`/team/${member.slug}`)).text();
    const text = html.replace(/<script[\s\S]*?<\/script>/g, "");

    expect([...text.matchAll(/<h1[\s>]/g)]).toHaveLength(1);
    expect(text).toMatch(new RegExp(`<h1[\\s\\S]*?${member.name.split(" ")[0]}`));
    expect(text).toContain(`<title>${member.seo.title.replace("&", "&amp;")}`);
    expect(member.seo.title.startsWith(member.name)).toBe(true);
    expect(html).toContain(member.seo.description);
    expect(descriptions.has(member.seo.description)).toBe(false);
    descriptions.add(member.seo.description);
    expect(html).toMatch(
      new RegExp(`rel="canonical" href="https://apecdigital\\.tech/team/${member.slug}"`),
    );
    expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);

    const graphs = jsonLd(html);
    const nodes = graphs.flatMap((g) => g["@graph"] ?? [g]);
    const ids = new Set(nodes.map((n) => n["@id"]));
    for (const ref of graphs.flatMap((g) => refs(g))) expect(ids, ref).toContain(ref);

    const profile = nodes.find((n) => n["@type"] === "ProfilePage")!;
    expect(profile.dateModified).toMatch(/^\d{4}-\d\d-\d\d/);
    const person = nodes.find((n) => n["@type"] === "Person")!;
    expect(person.name).toBe(member.name);
    expect((person.image as { url: string }).url).toMatch(/^https:\/\//);
    expect(person.sameAs).toEqual(member.socials.map((s) => s.url));
    for (const url of person.sameAs as string[]) expect(url).toMatch(/^https:\/\//);

    for (const { a } of memberQuestions(member))
      expect(text).toContain(a.slice(0, 40).replace(/&/g, "&amp;"));
  });
}

test("the home page names the real site and only what it shows of each person", async ({
  request,
}) => {
  const html = await (await request.get("/")).text();
  expect(html).toMatch(/rel="canonical" href="https:\/\/apecdigital\.tech\/?"/);
  for (const path of ["/", "/sitemap.xml", "/robots.txt", "/llms.txt"])
    expect(await (await request.get(path)).text(), path).not.toContain("localhost");
  // The studio's own channel: linked where people see it and named in the data.
  expect(html.split("https://www.youtube.com/@APECDigital").length).toBeGreaterThan(2);
  const people = jsonLd(html)
    .flatMap((g) => g["@graph"] ?? [g])
    .filter((n) => n["@type"] === "Person");
  expect(people).toHaveLength(team.length);
  for (const p of people)
    expect(Object.keys(p).sort()).toEqual(["@id", "@type", "jobTitle", "name", "url", "worksFor"]);
});

test("the Google ownership file is served bare", async ({ request }) => {
  const res = await request.get("/googleb162bf75502ce950.html", { maxRedirects: 0 });
  expect(res.status()).toBe(200);
  expect(await res.text()).toBe("google-site-verification: googleb162bf75502ce950.html");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("googleb162");
});
