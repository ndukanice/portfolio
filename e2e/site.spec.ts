import { expect, test } from "@playwright/test";
import { projects } from "../src/data";

for (const width of [360, 768, 1280]) {
  test(`fits a ${width}px screen with every image loaded`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(extra).toBeLessThanOrEqual(0);
    for (const image of await page.getByRole("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
  });
}

test("shows every project and a CV without a phone number", async ({ page, request }) => {
  await page.goto("/");
  for (const { name } of projects) await expect(page.getByRole("heading", { name })).toBeVisible();
  expect(await page.content()).not.toContain("+234");
  const href = await page.getByRole("link", { name: "Download my CV" }).getAttribute("href");
  const cv = await request.get(href!);
  expect(cv.headers()["content-type"]).toContain("application/pdf");
});
