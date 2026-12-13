import { test, expect } from "@playwright/test";
import { taskGroups } from "../src/components/marketing/cinematic-content";
import { chapters, spanplafonds } from "../src/components/marketing/case-links";

test.use({ reducedMotion: "reduce" });

test("the entire task list remains usable on a short mobile screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const header = page.getByRole("banner");
  await header.getByRole("button", { name: "Menu openen" }).click();
  const nav = header.getByRole("navigation");
  await nav.getByRole("button", { name: "Toepassingen" }).click();
  const tasks = nav.locator("#nav-menu-toepassingen");
  await expect(tasks.getByRole("link").first()).toHaveText("Alle 10 toepassingen");
  expect(await tasks.locator('a[href^="/toepassingen/"]').allTextContents()).toEqual(taskGroups.flatMap(group => group.tasks.map(task => task.menuLabel)));
  expect(await nav.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  await tasks.getByRole("link", { name: "Werfmarges bewaken" }).scrollIntoViewIfNeeded();
  await expect(header.getByRole("button", { name: "Menu sluiten" })).toBeInViewport();
  await tasks.getByRole("link", { name: "Werfmarges bewaken" }).click();
  await expect(page).toHaveURL(/\/toepassingen\/werfmarges-bewaken$/);
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  await header.getByRole("button", { name: "Menu openen" }).click();
  await nav.getByRole("button", { name: "Toepassingen" }).click();
  await expect(nav.getByRole("link", { name: "Werfmarges bewaken" })).toHaveAttribute("aria-current", "page");
  await header.getByRole("button", { name: "Menu sluiten" }).click();
  await expect(nav).toBeHidden();
});

test("the case is linked from the navigation and sitemap without replacing the live homepage", async ({ page, request }) => {
  await page.goto("/");
  const published = spanplafonds.status === "published";
  await expect(page.getByRole("banner").getByRole("link", { name: "Cases", exact: true })).toHaveCount(published ? 1 : 0);
  await expect(page.locator('main a[href="/cases/spanplafonds"]')).toHaveCount(0);
  await page.locator("#nav-trigger-toepassingen").click();
  await expect(page.locator('#nav-menu-toepassingen a[href="/cases/spanplafonds"]')).toHaveCount(published ? 1 : 0);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.includes("/cases/spanplafonds")).toBe(published);
  expect(sitemap).not.toContain("conceptofferte-voorbeeld");
  await page.goto("/cases");
  await expect(page.getByRole("main").getByText("Demo", { exact: true })).toHaveCount(3);
  await expect(page.locator("main video, a[href*='conceptofferte-voorbeeld']")).toHaveCount(0);
});

test("the film waits for play and links its estimate to the right conversation", async ({ page }) => {
  test.skip(spanplafonds.status !== "published");
  const requests: string[] = [];
  page.on("request", req => { if (req.url().includes(spanplafonds.movie)) requests.push(req.url()); });
  await page.goto("/");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  await page.locator("#nav-trigger-toepassingen").click();
  await page.getByRole("banner").getByRole("link", { name: /Case over spanplafonds/ }).click();
  await expect(page).toHaveURL(/\/cases\/spanplafonds$/);
  const video = page.locator("main video");
  await expect(video).toHaveCount(1);
  await expect(video).not.toHaveAttribute("src", /./);
  await expect(video.locator("track")).toHaveAttribute("srclang", "nl");
  await expect(page.getByRole("group", { name: "Kies een fragment" }).getByRole("button")).toHaveCount(chapters.length);
  await page.getByText("Lees de volledige tekst van de film").click();
  await expect(page.getByText(/Zit jij na de werkuren/)).toBeVisible();
  expect(requests).toEqual([]);
  await expect(page.locator("#raming")).toContainText("773 uur");
  await page.getByRole("link", { name: "Bespreek je eigen offerte" }).click();
  await expect(page).toHaveURL(/contact\?onderwerp=spanplafonds$/);
  await expect(page.locator("h1")).toHaveText("Neem één offerte mee.");
  await expect(page.getByRole("link", { name: "hello@nauvi.ai" })).toHaveAttribute("href", "mailto:hello@nauvi.ai?subject=Mijn%20offerteproces");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://nauvi.ai/contact");
});

test("mobile chapter selection seeks in the film with Dutch captions", async ({ page, request }) => {
  test.skip(spanplafonds.status !== "published");
  const part = await request.get(spanplafonds.movie, { headers: { Range: "bytes=1500-1599" } });
  expect(part.status()).toBe(206);
  expect((await part.body()).byteLength).toBe(100);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cases/spanplafonds#offerte");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  const film = page.locator("video");
  await expect(film).not.toHaveAttribute("src", /./);
  await expect(page.getByRole("button", { name: /Speel de video af vanaf 01:15/ })).toBeInViewport();
  if (await film.evaluate((video: HTMLVideoElement) => video.canPlayType('video/mp4; codecs="avc1.42E01E"'))) {
    await page.getByRole("button", { name: /Speel de video af vanaf 01:15/ }).click();
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(75);
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.textTracks[0].cues?.length)).toBeGreaterThan(35);
    await page.getByRole("button", { name: /01:55/ }).click();
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(115);
    await page.getByRole("button", { name: /00:45/ }).click();
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeLessThan(55);
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.paused)).toBe(false);
  }
});

test("training is linked from services, includes the exercise and keeps its contact subject", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Alles weigeren" }).click();
  await page.locator("#nav-trigger-diensten").click();
  await page.getByRole("banner").getByRole("link", { name: "AI-opleidingen" }).click();
  await expect(page).toHaveURL(/\/ai-opleidingen$/);
  await page.getByRole("link", { name: "Bekijk een oefening" }).click();
  await expect(page.locator("#training-exercise")).toBeInViewport();
  await page.getByRole("link", { name: "Bespreek een opleiding" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Met welk team wil je oefenen?");
  await expect(page.getByRole("link", { name: "hello@nauvi.ai" })).toHaveAttribute("href", "mailto:hello@nauvi.ai?subject=AI-opleiding");
});
