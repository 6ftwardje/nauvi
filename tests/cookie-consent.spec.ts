import { test, expect } from "@playwright/test";

test("the Calendly embed requires consent and stays blocked after withdrawal", async ({ page }) => {
  const requestUrls: string[] = [];
  await page.route("https://calendly.com/**", route => {
    requestUrls.push(route.request().url());
    return route.fulfill({ contentType: "text/html", body: "<p>Calendly testagenda</p>" });
  });

  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookie-instellingen" });
  const booking = page.getByRole("banner").getByRole("button", { name: "Maak je bedrijf toekomstklaar", exact: true });
  const dialog = page.getByRole("dialog");
  const calendar = page.locator("iframe[src^='https://calendly.com/']");
  const settings = page.getByRole("contentinfo").getByRole("button", { name: "Cookie-instellingen" });
  await expect(banner).toBeVisible();

  await booking.click();
  await expect(dialog.getByRole("link", { name: "Boek via Calendly" })).toBeVisible();
  await expect(calendar).toHaveCount(0);
  await dialog.getByRole("button", { name: "Afspraakvenster sluiten" }).click();
  await banner.getByRole("button", { name: "Alles weigeren" }).click();
  await page.reload();
  await expect(banner).toHaveCount(0);
  await booking.click();
  await expect(calendar).toHaveCount(0);
  expect(requestUrls).toHaveLength(0);

  await dialog.getByRole("button", { name: "Cookie-instellingen" }).click();
  await expect(banner.getByRole("heading")).toBeFocused();
  await banner.getByRole("button", { name: "Alles accepteren" }).click();
  await page.reload();
  await expect(banner).toHaveCount(0);
  await expect(calendar).toHaveCount(0);
  await booking.click();
  await expect(calendar.contentFrame().getByText("Calendly testagenda")).toBeVisible();
  await dialog.getByRole("button", { name: "Afspraakvenster sluiten" }).click();

  await settings.click();
  await banner.getByRole("button", { name: "Alles weigeren" }).click();
  await expect(settings).toBeFocused();
  await booking.click();
  await expect(dialog.getByRole("link", { name: "Maak een afspraak per e-mail" })).toBeVisible();
  await expect(calendar).toHaveCount(0);
  expect(requestUrls).toHaveLength(1);
});
