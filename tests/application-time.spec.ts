import { expect, test } from "@playwright/test";
import { guides } from "../src/components/marketing/application-guide";

test("the mobile calculator updates both savings totals and keeps the Nauvi estimate fixed", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/toepassingen/offertes-voorbereiden#tijdwinst");
  const calculator = page.locator("#tijdwinst");
  const weekly = calculator.getByRole("slider", { name: /per week/i });
  const minutes = calculator.getByRole("slider", { name: /per offerte/i });
  const result = calculator.locator('[role="status"]');
  await expect(result.locator("strong")).toHaveText("3 uur");

  await weekly.press("ArrowRight");
  await expect(result.locator("strong")).toHaveText("3 uur 30 min");
  await minutes.press("ArrowRight");
  await expect(result.locator("strong")).toHaveText("3 uur 37 min");
  await expect(result).toContainText("166 uur 22 min bespaard in 46 werkweken");
  await expect(calculator.getByText("15 min", { exact: true })).toBeVisible();

  await calculator.getByRole("button", { name: "Herstel het voorbeeld" }).press("Enter");
  await expect(weekly).toHaveValue("6");
  await expect(minutes).toHaveValue("45");
  await expect(result.locator("strong")).toHaveText("3 uur");
  await expect(result).toContainText("138 uur bespaard in 46 werkweken");
});

test("typing a large volume expands the slider and a shorter task shows extra time", async ({ page }) => {
  await page.goto("/toepassingen/leverbonnen-verwerken#tijdwinst");
  const calculator = page.locator("#tijdwinst");
  const volume = calculator.getByRole("slider", { name: /per week/i });
  const result = calculator.getByRole("status");

  await calculator.getByRole("textbox", { name: /per week/i }).fill("601");
  await expect(volume).toHaveValue("601");
  await volume.press("ArrowLeft");
  await expect(calculator.getByRole("textbox", { name: /per week/i })).toHaveValue("600");
  await expect(result.locator("strong")).toHaveText("50 uur");
  await calculator.getByRole("textbox", { name: /per bon/i }).fill("1");
  await expect(result).toContainText("Extra tijd per week");
  await expect(result.locator("strong")).toHaveText("10 uur");
  await volume.press("Home");
  await expect(result.locator("strong")).toHaveText("0 min");
});

for (const [slug, { time }] of Object.entries(guides)) {
  test(`${slug} offers two sliders and a fixed time per task`, async ({ page }) => {
    await page.goto(`/toepassingen/${slug}#tijdwinst`);
    const calculator = page.locator("#tijdwinst");
    await expect(calculator.getByRole("slider")).toHaveCount(2);
    await expect(calculator.getByRole("textbox")).toHaveCount(2);
    await expect(calculator.getByText(`Met Nauvi per ${time.singular}`)).toBeVisible();
    await expect(calculator.getByText(`${time.withNauvi} min`, { exact: true })).toBeVisible();
  });
}
