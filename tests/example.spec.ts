import { test, expect } from "@playwright/test";

const pages = [
  "/",
  "/work",
  "/services",
  "/about",
  "/contact",
];

for (const path of pages) {
  test(`should load ${path} successfully`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);

    await expect(page.locator("main")).toBeVisible();

    await expect(page.locator("h1").first()).toBeVisible();
  });
}