import { test, expect } from "@playwright/test";

test("Nauvi keeps its public homepage free of login links", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/^Nauvi/);
  await expect(page.getByRole("banner").getByRole("link", { name: "Nauvi startpagina" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Geef het werk dat blijft liggen uit handen.");
  await expect(page.locator('a[href="/app"]')).toHaveCount(0);
  await expect(page.getByRole("banner").getByRole("button", { name: "Plan een kennismaking", exact: true })).toBeVisible();
  const hero = page.getByRole("region", { name: "Geef het werk dat blijft liggen uit handen." });
  await expect(hero.getByRole("button")).toHaveCount(0);
  await expect(hero.getByRole("link", { name: "Ontdek Nauvi" })).toHaveAttribute("href", "/platform");
});

test("the public landing page keeps the live chapters and carousel", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  expect(await page.locator("main > section").evaluateAll(sections => sections.map(section => section.id))).toEqual([
    "", "integraties", "services", "dienstverlening", "", "ai-agents", "toepassingen", "vragen", "waarom-nu",
  ]);
  await expect(page.locator("#vragen details")).toHaveCount(8);
  await expect(page.locator('header a[data-current="true"]')).toHaveAttribute("href", "/toepassingen");
  await expect(page.getByRole("button", { name: "Vraag het aan Nauvi" })).toHaveCount(0);
  const cards = page.locator("#application-carousel > a");
  await expect(cards).toHaveCount(10);
  await expect(cards.first()).toHaveAttribute("href", "/toepassingen/offertes-voorbereiden");
  await expect(cards.nth(1)).toHaveAttribute("href", "/toepassingen/werfverslagen-maken");
  const back = page.getByRole("button", { name: "Vorige toepassing" });
  await expect(back).toBeDisabled();
  await page.getByRole("button", { name: "Volgende toepassing" }).click();
  await expect(back).toBeEnabled();
  await back.click();
  await expect(back).toBeDisabled();
});

test("login redirects to Synaps and forwards only invitation parameters", async ({ request }) => {
  const login = await request.get("/app", { maxRedirects: 0 });
  expect(login.status()).toBe(307);
  expect(login.headers().location).toBe("https://synaps.example.test/app");
  expect(login.headers()["x-robots-tag"]).toContain("noindex");

  for (const key of ["invite", "token"]) {
    const incoming = `/?${key}=fictional%2Broute%2Fcheck&campaign=nauvi`;
    const legacy = await request.get(incoming, { maxRedirects: 0 });
    expect(legacy.status()).toBe(307);
    expect(legacy.headers().location).toBe(`/app?${key}=fictional%2Broute%2Fcheck`);

    const direct = await request.get(`/app${incoming.slice(1)}`, { maxRedirects: 0 });
    expect(direct.status()).toBe(307);
    expect(direct.headers().location).toBe(`https://synaps.example.test/app?${key}=fictional%2Broute%2Fcheck`);
    expect(direct.headers()["cache-control"]).toBe("no-store");
  }
});

test("the sitemap lists public canonical pages and robots advertises the sitemap", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  expect(new Set(urls).size).toBe(urls.length);
  expect(urls).toEqual(expect.arrayContaining([
    "https://nauvi.ai/",
    "https://nauvi.ai/contact",
    "https://nauvi.ai/privacy",
    "https://nauvi.ai/toepassingen/werfverslagen-maken",
    "https://nauvi.ai/toepassingen/offertes-voorbereiden",
  ]));
  expect(urls).not.toContain("https://nauvi.ai/app");

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Sitemap: https://nauvi.ai/sitemap.xml");

  for (const url of urls) {
    const { origin, pathname } = new URL(url);
    expect(origin).toBe("https://nauvi.ai");
    const response = await request.get(pathname, { maxRedirects: 0 });
    expect(response.status()).toBe(200);
    const canonicals = [...(await response.text()).matchAll(/<link rel="canonical" href="([^"]+)"/g)]
      .map(([, href]) => new URL(href).href);
    expect(canonicals).toEqual([url]);
  }
});

test("the footer opens Contact with booking and email, and links through to Privacy", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Kies een moment via Calendly" })).toHaveAttribute("href", /^https:\/\/calendly\.com\//);
  await expect(page.getByRole("link", { name: "hello@nauvi.ai", exact: true })).toHaveAttribute("href", "mailto:hello@nauvi.ai");
  await page.getByRole("main").getByRole("link", { name: "privacyverklaring", exact: true }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
  await expect(page.getByRole("link", { name: "hello@nauvi.ai", exact: true }).first()).toHaveAttribute("href", "mailto:hello@nauvi.ai");
});

test("the quote example traces prices to their source and offers downloads", async ({ page }) => {
  await page.goto("/toepassingen/werfverslagen-maken#voorbeeld");
  await page.getByRole("link", { name: "Bekijk het offertevoorbeeld" }).click();
  await expect(page).toHaveURL(/\/toepassingen\/offertes-voorbereiden#voorbeeld$/);
  await expect(page.getByRole("heading", { name: "Conceptofferte OFF-26024", exact: true })).toBeVisible();
  const illustration = page.getByRole("figure", { name: "02 · Plinten plaatsen" });
  await expect(illustration.getByRole("link", { name: /Bestekpost 02.*36 lm/ })).toHaveAttribute("href", "#bestek-post-02");
  await expect(illustration.getByRole("link", { name: /Tarief PL-01.*12,00/ })).toHaveAttribute("href", "#tarief-pl-01");
  await illustration.getByRole("link", { name: /Offertepost 02.*432,00/ }).press("Enter");
  await expect(page).toHaveURL(/#offerte-post-02$/);
  await expect(page.locator("#offerte-post-02")).toBeFocused();
  const workflow = page.getByRole("navigation", { name: "Stappen in de productdemo" });
  const conceptStep = workflow.getByRole("link", { name: "Concept", exact: true });
  await conceptStep.press("Enter");
  await expect(page).toHaveURL(/#demo-concept$/);
  await expect(conceptStep).toHaveAttribute("aria-current", "location");
  const quote = page.getByRole("table", { name: "Berekende offerteposten" });
  await expect(quote.getByText(/4[.\s]?332,00/)).toBeVisible();
  await quote.getByRole("link", { name: "Bestekpost 01", exact: true }).click();
  await expect(page).toHaveURL(/#bestek-post-01$/);
  await expect(page.locator('[data-quote-post="01"][data-quote-match]')).toHaveCount(2);
  await expect(workflow.getByRole("link", { name: "Invoer", exact: true })).toHaveAttribute("aria-current", "location");
  await quote.getByRole("link", { name: "Tarief VL-01", exact: true }).click();
  await expect(page).toHaveURL(/#tarief-vl-01$/);
  await expect(page.getByText("De post staat buiten het subtotaal.", { exact: false })).toBeVisible();
  for (const [name, filename] of [["Conceptofferte PDF", "conceptofferte-gelijkvloers.pdf"], ["Calculatieblad Excel", "calculatieblad-gelijkvloers.xlsx"]] as const) {
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name, exact: true }).click()]);
    expect(download.suggestedFilename()).toBe(filename);
  }
  await expect(page.getByRole("heading", { name: "Wat je team controleert" })).toBeVisible();
});

test("desktop menu switches on hover and restores keyboard focus on Escape", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  const trigger = header.getByRole("button", { name: "Toepassingen", exact: true });
  const services = header.getByRole("button", { name: "Diensten", exact: true });
  await services.hover();
  await expect(services).toHaveAttribute("aria-expanded", "true");
  await expect(header.getByRole("link", { name: "AI-agents & automatisering" })).toHaveAttribute("href", "/agents");
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(services).toHaveAttribute("aria-expanded", "false");
  const menu = header.locator("#nav-menu-toepassingen");
  await expect(menu.locator('a[href^="/toepassingen/"]')).toHaveCount(10);
  expect(await menu.evaluate(element => element.clientWidth)).toBe(await page.evaluate(() => document.documentElement.clientWidth));
  await trigger.press("ArrowDown");
  await expect(menu.getByRole("link", { name: "Alle 10 toepassingen" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await expect(menu).toBeVisible();
  await trigger.press("Space");
  await expect(menu).toBeHidden();
  await trigger.press("ArrowDown");
  await expect(menu.getByRole("link", { name: "Alle 10 toepassingen" })).toBeFocused();
  await page.mouse.click(10, 530);
  await expect(menu).toBeHidden();
});

test("desktop menus animate one uninterrupted surface on open, switch and close", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  const surface = page.locator('#primary-nav > [aria-hidden="true"]');
  const changes = await surface.evaluateHandle(element => {
    const events: string[] = [];
    element.addEventListener("transitionend", event => {
      if (event instanceof TransitionEvent && event.propertyName === "clip-path") {
        events.push(getComputedStyle(element).opacity);
      }
    });
    return events;
  });
  const tasks = page.locator("#nav-trigger-toepassingen");
  await tasks.hover();
  await expect.poll(() => changes.jsonValue()).toEqual(["1"]);
  await page.locator("#nav-trigger-diensten").hover();
  await expect.poll(() => changes.jsonValue()).toEqual(["1", "1"]);
  await expect(page.locator("#nav-menu-toepassingen")).toHaveAttribute("inert", "");
  await page.mouse.move(50, 620);
  await expect.poll(() => changes.jsonValue()).toEqual(["1", "1", "0"]);
  await expect(surface).toBeHidden();
  await changes.dispose();
});

test("mobile menu switching reveals the start of the new group after scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  const header = page.getByRole("banner");
  const booking = header.getByRole("button", { name: "Plan een kennismaking" });
  await expect(booking).toBeHidden();
  await header.getByRole("button", { name: "Menu openen" }).click();
  await page.locator("#nav-trigger-toepassingen").click();
  await page.locator("#nav-menu-toepassingen").getByText("Werfmarges bewaken").scrollIntoViewIfNeeded();
  await page.locator("#nav-trigger-diensten").click();
  await expect(page.locator("#nav-trigger-toepassingen")).toBeInViewport({ ratio: 1 });
  await expect(header.getByText("Een taak kiezen")).toBeInViewport({ ratio: 1 });
  await booking.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(header.getByRole("button", { name: "Menu openen" })).toBeFocused();
});

test("application tabs keep their selection until a click or key activates another", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tablist", { name: "Toepassingen" });
  const first = tabs.getByRole("tab", { name: "Aanvragen & offertes" });
  const second = tabs.getByRole("tab", { name: "Werf & planning" });
  await second.hover();
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Aanvragen & offertes" })).toBeVisible();
  await second.click();
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Werf & planning" })).toBeVisible();
  await second.press("ArrowLeft");
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute("aria-selected", "true");
});

test("reduced motion leaves the hero poster in place without loading video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const video = page.locator("main video");
  await expect(page.getByRole("button", { name: /Beeldwissel/ })).toHaveCount(0);
  await expect(video).not.toHaveAttribute("src", /./);
  await expect(page.getByRole("heading", { level: 1 }).locator("span").first()).toHaveCSS("opacity", "1");
});

test("the walkthrough replaces the old layers and leads into the product benefits", async ({ page }) => {
  await page.goto("/platform");
  await expect(page.getByRole("heading", { name: "De lagen van Company Brain." })).toHaveCount(0);
  await expect(page.locator("#mogelijkheden + section")).toHaveAccessibleName("Zo werkt Company Brain.");
  const benefits = page.getByRole("region", { name: "Wat één gedeelde kennisbasis oplevert." });
  await expect(benefits.getByRole("listitem")).toHaveCount(5);
  await expect(benefits.getByRole("heading", { name: "Kennis hergebruiken" })).toBeVisible();
});

test("the mobile navigation opens the careers page and the vacancies section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu openen" }).click();
  const menu = page.getByRole("navigation", { name: "Hoofdnavigatie" });
  await expect(menu.getByRole("link", { name: /inloggen|login/i })).toHaveCount(0);
  await menu.getByRole("link", { name: "Over Nauvi" }).click();
  await expect(page).toHaveURL(/\/over-nauvi$/);
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  await page.getByRole("contentinfo").getByRole("link", { name: "Werken bij Nauvi" }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await expect(page.getByRole("heading", { level: 1, name: "Werken bij Nauvi" })).toBeVisible();
  await page.getByRole("link", { name: "Bekijk de vacatures" }).click();
  await expect(page).toHaveURL(/#vacatures$/);
  await expect(page.getByRole("heading", { name: "Vacatures", exact: true })).toBeInViewport();
  const openings = page.getByRole("region", { name: "Vacatures", exact: true });
  await expect(openings.getByRole("heading", { name: "Sales", exact: true })).toBeVisible();
  await expect(openings.getByRole("heading", { name: "Forward Deployed Engineer", exact: true })).toBeVisible();
  await expect(openings.getByRole("link", { name: "Solliciteer voor Sales" }))
    .toHaveAttribute("href", "mailto:careers@example.test?subject=Sollicitatie%20voor%20Sales%20bij%20Nauvi");
  await expect(openings.getByRole("link", { name: "Solliciteer voor Forward Deployed Engineer" }))
    .toHaveAttribute("href", "mailto:careers@example.test?subject=Sollicitatie%20voor%20Forward%20Deployed%20Engineer%20bij%20Nauvi");
  await openings.getByRole("link", { name: "Privacy bij sollicitaties" }).click();
  await expect(page).toHaveURL(/\/privacy#sollicitaties$/);
  await expect(page.getByRole("heading", { name: "Sollicitaties", exact: true })).toBeInViewport();
});

test("the product walkthrough follows the hero and preserves edited approvals when switching demos", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/platform");
  const demo = page.getByRole("region", { name: "Van kennis naar uitgevoerd werk." });
  const tabs = demo.getByRole("tablist");
  const knowledge = tabs.getByRole("tab", { name: "Kennis vastleggen" });
  const review = tabs.getByRole("tab", { name: "Werk goedkeuren" });
  await expect(page.locator('section[aria-labelledby="company-brain-heading"] + section')).toHaveAttribute("id", "mogelijkheden");
  await expect(knowledge).toHaveAttribute("aria-selected", "true");
  await expect(demo.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "92");

  await knowledge.focus();
  await page.keyboard.press("End");
  await expect(review).toBeFocused();
  const panel = demo.getByRole("tabpanel", { name: "Werk goedkeuren" });
  await panel.getByRole("button", { name: "Aanpassen" }).click();
  await panel.getByRole("textbox", { name: "Antwoord op een klantvraag" }).fill("We sturen je vrijdag een voorstel.");
  await panel.getByRole("button", { name: "Opslaan" }).click();
  await knowledge.click();
  await review.click();
  await expect(panel.getByText("We sturen je vrijdag een voorstel.")).toBeVisible();
  await panel.getByRole("button", { name: "Goedkeuren", exact: true }).click();
  await expect(panel.getByRole("heading", { name: "Jouw akkoord is vastgelegd" })).toBeVisible();
});

test("existing product fragments open the matching demo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/platform#bedrijfskennis");
  const demo = page.getByRole("region", { name: "Van kennis naar uitgevoerd werk." });
  await expect(demo.getByRole("tab", { name: "Bronnen verkennen" })).toHaveAttribute("aria-selected", "true");
  await demo.getByRole("button", { name: "Hoe maken we een offerte?" }).click();
  await expect(demo.getByText(/Volgens jullie werkwijze begint een offerte/).filter({ visible: true })).toBeVisible();
  await page.getByRole("contentinfo").getByRole("link", { name: "Nauvi Agents" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "AI-agents voor kantoor en werf." })).toBeVisible();
  await page.getByRole("link", { name: "Probeer de interactieve demo" }).click();
  await expect(demo.getByRole("tab", { name: "Agents aan het werk" })).toHaveAttribute("aria-selected", "true");
});

test("the knowledge demo can be paused and replayed to completion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/platform");
  const demo = page.getByRole("region", { name: "Van kennis naar uitgevoerd werk." });
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole("button", { name: "Pauzeer voorbeeld Company Brain" }).click();
  const replay = demo.getByRole("button", { name: "Speel voorbeeld Company Brain opnieuw af" });
  await replay.click();
  await expect(demo.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "92", { timeout: 7000 });
  await expect(replay).toBeVisible();
});
