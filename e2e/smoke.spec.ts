import { expect, test, type Page } from "@playwright/test";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

/** Each person's own contact details (Mustafa 2026-12-31). A wrong number here is a lost client. */
const PEOPLE = [
  ["muhammad-huzaifa", "Muhammad Huzaifa", "923144116099", ["muhammadhuzaifa687"]],
  ["mustafa-ishaq", "Mustafa Ishaq", "923165792776", ["mustafaishaq_444", "stymite123"]],
  ["hamad-alam", "Hamad Alam", "923288559926", ["its_me_hamadalam", "HamadAlam311"]],
  ["mian-faizyab", "Mian Faizyab", "923038654840", ["faizi__1928"]],
  ["abdur-rahman", "Abdur Rahman", "923085388563", ["abdur__rahman646"]],
] as const;

test("home renders the headline and the five, with no TODO text", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toContainText("Agency for");
  await expect(h1).toContainText("Creatives");
  await expect(page.locator("#team .team-card")).toHaveCount(5);
  for (const id of ["team", "services", "process", "questions", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("body")).not.toContainText("TODO:");

  // No sideways scrolling at any width or motion setting.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("a crawler that runs no script gets the whole home page", async ({ request }) => {
  const body = await (await request.get("/")).text();
  for (const [slug, name, whatsapp] of PEOPLE) {
    expect(body).toContain(`href="/team/${slug}"`);
    expect(body).toContain(name);
    expect(body).toContain(`https://wa.me/${whatsapp}`);
  }
  for (const text of ["Agency for", "AI Agents &amp; Automation", "Who founded APEC Digital?"]) {
    expect(body).toContain(text);
  }
  expect(body.length).toBeLessThan(400_000);
});

test("skip link moves focus past the navigation", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "keyboard check runs at desktop width");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("primary nav links jump to their sections", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "the link row is desktop only");
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Services" })
    .click();
  await expect(page.locator("#services")).toBeInViewport();
});

test("the opening plays with scrolling and never locks it", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!reduced) {
    await page.evaluate(() => {
      const intro = document.querySelector<HTMLElement>("[data-intro]")!;
      window.scrollTo(0, intro.offsetHeight - window.innerHeight);
    });
    await expect(page.locator("[data-intro-line]").last()).toBeVisible();
  }
  await page.locator("#team").scrollIntoViewIfNeeded();
  await expect(page.locator("#team")).toBeInViewport();
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");
  expect(errors).toEqual([]);
});

test("controls are big enough to tap and text is big enough to read", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  const problems = await page.evaluate(() => {
    const small: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("a, button")) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      // elementFromPoint only answers for the visible viewport, so the extended-hit-area
      // check below is only meaningful for what is actually on screen.
      if (r.top < 8 || r.bottom > window.innerHeight - 8) continue;
      // Where the box must stay small for the design, the hit area is extended with
      // a pseudo-element, so check what a tap at the edges actually lands on.
      const reaches = (dy: number) =>
        document.elementFromPoint(r.left + r.width / 2, dy)?.closest("a, button") === el;
      const tall = r.height >= 44 || (reaches(r.top - 5) && reaches(r.bottom + 5));
      if (!tall) small.push(`${el.tagName}.${el.className} ${Math.round(r.height)}px`);
    }

    const tiny: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < 11) tiny.push(`${size}px ${el.tagName}.${el.className}`);
    }
    return { small, tiny };
  });

  expect(problems.small).toEqual([]);
  expect(problems.tiny).toEqual([]);
});

for (const [slug, name, whatsapp, handles] of PEOPLE) {
  test(`${name}: page, own contacts and structured data`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(`/team/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(new RegExp(`^${name} — .+ \\| APEC Digital$`));
    await expect(page.locator("body")).not.toContainText("TODO:");

    // Every WhatsApp link in this person's own page goes to this person.
    const chats = await page
      .locator('article a[href^="https://wa.me/"]')
      .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
    expect(chats.length).toBeGreaterThanOrEqual(2);
    expect(new Set(chats)).toEqual(new Set([`/${whatsapp}`]));
    for (const handle of handles) {
      await expect(page.locator(`article a[href*="/${handle}"]`).first()).toBeVisible();
    }

    const graphs = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent!)));
    const nodes = graphs.flatMap((g) => g["@graph"] ?? [g]);
    const person = nodes.find((n) => n["@type"] === "Person");
    expect(person.name).toBe(name);
    expect(person.telephone).toBe(`+${whatsapp}`);
    for (const handle of handles) expect(person.sameAs.join(" ")).toContain(handle);
    expect(nodes.map((n) => n["@type"])).toEqual(
      expect.arrayContaining(["ProfilePage", "BreadcrumbList", "FAQPage"]),
    );

    await expect(
      page.getByRole("navigation", { name: "Meet the others" }).locator("a"),
    ).toHaveCount(4);
    expect(errors).toEqual([]);
  });
}

test("the pause choice for the portrait is remembered", async ({ page }) => {
  await page.goto("/team/mustafa-ishaq");
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  test.skip(reduced, "nothing plays by itself with reduced motion");
  await page.getByRole("button", { name: "Pause the portrait" }).click();
  await page.reload();
  await page.waitForTimeout(1500);
  await expect(page.getByRole("button", { name: "Play the portrait" })).toBeVisible();
});

test("with reduced motion the portrait stays a still and no video is fetched", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "reduced-motion", "the others play the portrait");
  const videos: string[] = [];
  page.on("request", (r) => r.url().endsWith(".mp4") && videos.push(r.url()));
  await page.goto("/team/mustafa-ishaq");
  await page.waitForTimeout(1500);
  await expect(page.getByRole("button", { name: "Play the portrait" })).toBeVisible();
  expect(videos).toEqual([]);
});

test("on a member's page the menu's Contact goes to that person", async ({ page }, testInfo) => {
  await page.goto("/team/hamad-alam");
  if (testInfo.project.name === "mobile-390") {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Contact" })
      .click();
  } else {
    await page.locator("#site-header").getByRole("link", { name: "Contact" }).click();
  }
  await expect(page).toHaveURL(/\/team\/hamad-alam#contact$/);
  await expect(page.locator("article #contact")).toBeInViewport();
});

test("the phone menu opens and jumps to a section", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-390", "the menu button is phone only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Services" })
    .click();
  await expect(page.locator("#services")).toBeInViewport();
});

test("links from the old site still arrive", async ({ page, request }) => {
  await page.goto("/#portfolio-hamad-alam");
  await expect(page).toHaveURL(/\/team\/hamad-alam$/);
  const old = await request.get("/home.html", { maxRedirects: 0 });
  expect(old.status()).toBe(308);
  expect(old.headers().location).toBe("/");
});

test("without WebGL the opening is one still screen", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  test.skip(reduced, "already a still screen");
  await page.mouse.wheel(0, 60);
  await expect(page.locator("[data-intro][data-still]")).toBeAttached();
  const box = await page.locator("[data-intro]").boundingBox();
  expect(box!.height).toBeLessThan(page.viewportSize()!.height * 1.2);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("without scripts every step can be read and nothing is an empty scroll", async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: testInfo.project.use.viewport,
    baseURL: testInfo.project.use.baseURL,
  });
  const page = await context.newPage();
  await page.goto("/");
  const height = page.viewportSize()!.height;
  expect((await page.locator("[data-intro]").boundingBox())!.height).toBeLessThan(height * 1.2);
  await page.locator("#process").scrollIntoViewIfNeeded();
  const tops = await page
    .locator("#process [data-step]")
    .evaluateAll((items) => items.map((el) => Math.round(el.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(4);
  await context.close();
});

test("a CV downloads under the person's name", async ({ page }) => {
  await page.goto("/team/hamad-alam");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download PDF" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("hamad-alam-CV.pdf");
});

test("search files: sitemap, robots, llms.txt and short links", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [slug] of PEOPLE) expect(sitemap).toContain(`/team/${slug}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  expect(await (await request.get("/llms.txt")).text()).toContain("Who is Mustafa Ishaq?");
  const short = await request.get("/mustafa", { maxRedirects: 0 });
  expect(short.status()).toBe(308);
  expect(short.headers().location).toBe("/team/mustafa-ishaq");
});

test("member pages for unknown slugs are 404", async ({ page }) => {
  const response = await page.goto("/team/not-a-member");
  expect(response?.status()).toBe(404);
  // The menu must not send a lost visitor back to the missing page.
  await expect(page.locator('#site-header a[href="/#contact"]')).toBeAttached();
});

test("unknown URLs show the 404 page", async ({ page }) => {
  const response = await page.goto("/this-peak-does-not-exist");
  expect(response?.status()).toBe(404);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This peak doesn’t exist.");
  await expect(page).toHaveTitle(/Page not found/);
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
});
