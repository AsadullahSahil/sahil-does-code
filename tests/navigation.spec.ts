import { test, expect } from "@playwright/test";

test.describe("Desktop navigation", () => {
  test("should display all main navigation links", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name === "Mobile Chrome");

    await page.goto("/");

    const navigation = page.getByRole("navigation", {
      name: "Main navigation",
    });

    await expect(navigation.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Work" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Services" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "About" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Contact" })).toBeVisible();
  });

  test("should navigate to the Work page", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "Mobile Chrome");

    await page.goto("/");

    const navigation = page.getByRole("navigation", {
      name: "Main navigation",
    });

    await navigation.getByRole("link", { name: "Work" }).click();

    await expect(page).toHaveURL(/\/work$/);
    await expect(
      page.getByRole("heading", { name: /Selected work/i }),
    ).toBeVisible();
  });

  test("should mark the current page as active", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name === "Mobile Chrome");

    await page.goto("/services");

    const navigation = page.getByRole("navigation", {
      name: "Main navigation",
    });

    await expect(
      navigation.getByRole("link", { name: "Services" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("should display the desktop contact CTA", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name === "Mobile Chrome");

    await page.goto("/");

    await expect(
    page.getByRole("banner").getByRole("link", {
        name: "Let's Work Together",
    }),
    ).toBeVisible();
  });
});

test.describe("Mobile navigation", () => {
  test("should open and close the mobile menu", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "Mobile Chrome");

    await page.goto("/");

    const menuButton = page.getByRole("button", {
      name: "Open navigation menu",
    });

    const mobileMenu = page.locator("#mobile-navigation");

    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(mobileMenu).toHaveAttribute("aria-hidden", "true");

    await menuButton.click();

    await expect(
      page.getByRole("button", { name: "Close navigation menu" }),
    ).toHaveAttribute("aria-expanded", "true");

    await expect(mobileMenu).toHaveAttribute("aria-hidden", "false");
    await expect(
    mobileMenu.getByRole("link", {
        name: "Work",
        exact: true,
    }),
    ).toBeVisible();

    await page.getByRole("button", {
      name: "Close navigation menu",
    }).click();

    await expect(mobileMenu).toHaveAttribute("aria-hidden", "true");
  });

  test("should close the mobile menu when Escape is pressed", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "Mobile Chrome");

    await page.goto("/");

    await page.getByRole("button", { name: "Open navigation menu" }).click();

    const mobileMenu = page.locator("#mobile-navigation");

    await expect(mobileMenu).toHaveAttribute("aria-hidden", "false");

    await page.keyboard.press("Escape");

    await expect(mobileMenu).toHaveAttribute("aria-hidden", "true");
    await expect(
      page.getByRole("button", { name: "Open navigation menu" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("should navigate and close the menu when a link is clicked", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "Mobile Chrome");

    await page.goto("/");

    await page.getByRole("button", { name: "Open navigation menu" }).click();

    const mobileMenu = page.locator("#mobile-navigation");

    await mobileMenu.getByRole("link", {
    name: "Work",
    exact: true,
    }).click();

    await expect(page).toHaveURL(/\/work$/);
    await expect(mobileMenu).toHaveAttribute("aria-hidden", "true");
  });
});